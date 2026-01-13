export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Mock database check
const VALID_EMAIL = "user@example.com";
const VALID_PASSWORD = "password123";

// Login function
export const login = async (email: string, password: string): Promise<AuthResponse> => {
  
  return new Promise((resolve, reject) => {
    
    // Timeout for fake load
    setTimeout(() => {

      // Basic simulation of backend validation
      if (email.toLowerCase() === VALID_EMAIL && password === VALID_PASSWORD) {
        resolve({
          user: {
            id: 'u_12345',
            email: VALID_EMAIL,
            name: 'Demo User'
          },
          token: 'mock_jwt_token_xyz_789'
        });
      } else {
        
        // Simulate specific error messages
        if (email.toLowerCase() !== VALID_EMAIL) {
          reject(new Error("We couldn't find an account with that email address."));
        } else {
          reject(new Error("Invalid password. Please try again."));
        }
      }
    }, 1500);
  });
};