import React from "react";

/**
 * Mutable auth state so stories can override it
 */
export const defaultMockAuthState = {
  isSignedIn: true,
  isLoaded: true,
  userId: "user_123",
  isOnboarded: true,
  isRegionAuthorised: true,
};

export type MockAuthState = typeof defaultMockAuthState;

let mockAuthState: MockAuthState = { ...defaultMockAuthState };

export const __setMockAuthState = (state: Partial<MockAuthState>) => {
  mockAuthState = { ...mockAuthState, ...state };
};

/**
 * Resets to defaults, then applies overrides. Called before every story from
 * .storybook/preview.tsx using `parameters.auth`, so state never leaks between stories.
 */
export const __resetMockAuthState = (
  overrides: Partial<MockAuthState> = {},
) => {
  mockAuthState = { ...defaultMockAuthState, ...overrides };
};

/**
 * ClerkProvider (noop wrapper)
 */
export const ClerkProvider = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

/**
 * useAuth mock
 */
export const useAuth = () => ({
  isLoaded: mockAuthState.isLoaded,
  isSignedIn: mockAuthState.isSignedIn,
  userId: mockAuthState.isSignedIn ? mockAuthState.userId : null,
  sessionId: mockAuthState.isSignedIn ? "sess_123" : null,
  getToken: async () => "mock-token",
});

/**
 * useUser mock
 */
export const useUser = () => ({
  isLoaded: mockAuthState.isLoaded,
  isSignedIn: mockAuthState.isSignedIn,
  user: mockAuthState.isSignedIn
    ? {
        id: mockAuthState.userId,
        firstName: "Billy",
        lastName: "Oak",
        fullName: "Billy Oak",
        primaryEmailAddress: {
          emailAddress: "billy@example.com",
        },
        publicMetadata: {
          owa: {
            isOnboarded: mockAuthState.isOnboarded,
            isRegionAuthorised: mockAuthState.isRegionAuthorised,
          },
        },
      }
    : null,
});

/**
 * Control components
 */
export const SignedIn = ({ children }: { children: React.ReactNode }) =>
  mockAuthState.isSignedIn ? <>{children}</> : null;

export const SignedOut = ({ children }: { children: React.ReactNode }) =>
  mockAuthState.isSignedIn ? null : <>{children}</>;

export const SignUpButton = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

export const SignInButton = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

export const SignIn = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

export const SignOutButton = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

export const UserButton = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

/**
 * Optional: redirect helpers (no-op)
 */
export const RedirectToSignIn = () => null;
export const RedirectToSignUp = () => null;
