import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { usePlayerContext } from "../context/player";
import { PlayerType } from "../utils/types";
import { APPLICATION_JSON, BASE_URL, HTTP_HEADER, HTTP_VERB } from "../utils/constants";
import { socket } from "../../socket";

export interface PlayerRegistrationInfo {
    name: string
    lastName: string
    email: string
    password: string
}

interface RegisterPlayerPayload {
    name: string
    lastName: string
    email: string
    firebaseId: string
    refreshToken: string
}

// Backend response interfaces
interface BackendResponseData {
    "new player_id": string;
}

interface BackendResponse {
    status: string;
    message: string;
    data: BackendResponseData;
}

export function useSignUp() {
    const { setPlayer } = usePlayerContext();
    async function registerPlayer(playerInfo: PlayerRegistrationInfo) {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, playerInfo.email, playerInfo.password);
            const user = userCredential.user
            const newPlayerPayload: RegisterPlayerPayload = {
                name: playerInfo.name,
                lastName: playerInfo.lastName,
                email: playerInfo.email,
                firebaseId: user.uid,
                refreshToken: user.refreshToken
            }
            
            const registerPlayerUrl = `${BASE_URL}/auth/sign-up`
            const response = await fetch(registerPlayerUrl, {
                headers: {
                    [HTTP_HEADER.CONTENT_TYPE]: APPLICATION_JSON
                },
                method: HTTP_VERB.POST,
                body: JSON.stringify(newPlayerPayload)
            })

            const data: BackendResponse = await response.json()
            
            // Add detailed logging to debug the response
            console.log("API Response:", data);
            console.log("Response status:", response.status);
            console.log("Response OK:", response.ok);
            
            if (!response.ok || data.status !== "success") {
                console.error("Impossible to register user", data)
                throw new Error(`Registration failed: ${data.message || 'Unknown error'}`)
            }

            // Check if data.data exists and has player_id
            if (!data.data || !data.data["new player_id"]) {
                console.error("No player ID in response:", data);
                throw new Error("Invalid response: missing player ID");
            }

            // Create the player object from registration info + backend response
            const newPlayer: PlayerType = {
                id: data.data["new player_id"],
                name: playerInfo.name,
                lastName: playerInfo.lastName,
                email: playerInfo.email,
                firebaseId: user.uid,
                createdAt: new Date(), // You might want to get this from backend
                updatedAt: new Date()  // You might want to get this from backend
            };

            console.log("New player data:", newPlayer);
            setPlayer(newPlayer)

            // Establish WebSocket connection after successful registration
            if (!socket.connected) {
                socket.connect();
                console.log("WebSocket connection established for player:", newPlayer.name);
                
                // Optional: Set up player-specific event listeners
                socket.on('connect', () => {
                    console.log('Connected to WebSocket server');
                    // You can emit player info or join specific rooms here
                    socket.emit('player-joined', {
                        playerId: newPlayer.id,
                        playerName: newPlayer.name
                    });
                });

                socket.on('disconnect', () => {
                    console.log('Disconnected from WebSocket server');
                });

                socket.on('connect_error', (error) => {
                    console.error('WebSocket connection error:', error);
                });
            }

        } catch (error) {
            console.error("Registration error details:", error)
            throw error; // Re-throw so the UI can handle it
        }
    }

    return {
        registerPlayer
    }
}