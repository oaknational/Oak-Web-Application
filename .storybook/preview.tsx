import React from "react";
import { createGlobalStyle, ThemeProvider } from "styled-components";
import { RouterContext } from "next/dist/shared/lib/router-context.shared-runtime";
import { fn } from "storybook/test";
import { Lexend } from "next/font/google";
import { withThemeFromJSXProvider } from "@storybook/addon-themes";

import "../src/browser-lib/oak-globals/oakGlobals";
import GlobalStyle from "../src/styles/GlobalStyle";
import SpriteSheet from "../src/components/SharedComponents/SpriteSheet";
import InlineSpriteSheet from "../src/components/GenericPagesComponents/InlineSpriteSheet";
import theme from "../src/styles/theme";

import "./jest-mock";
import {
  oakDarkTheme,
  oakDefaultTheme,
  OakGlobalStyle,
  OakThemeProvider,
  parseColor,
} from "@oaknational/oak-components";
import { Decorator, Parameters, ReactRenderer } from "@storybook/nextjs";

import { createNavigation } from "@storybook/nextjs/navigation.mock";

import { __resetMockAuthState } from "../src/storybook-mocks/clerk";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
});

export const parameters = {
  actions: {
    // 👇 Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked
    args: { onClick: fn(), onSubmit: fn() },
  },

  controls: {
    // sorts component props into alphabetical order
    sort: "alpha",
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  options: {
    storySort: {
      method: "alphabetical",
      // Leave "Introduction" first so that user lands there
      order: ["Introduction"],
    },
  },

  viewMode: "docs",

  previewTabs: {
    canvas: {
      hidden: true,
    },
  },

  nextRouter: {
    Provider: RouterContext.Provider,
  },

  docs: {
    codePanel: true,
  },

  nextjs: {
    appDirectory: true,
  },
};

export const OakThemeStyle = createGlobalStyle<{ theme: string }>`
  body, .docs-story, .sbdocs-preview {
    background-color: ${({ theme }) => {
      return parseColor(theme === "dark" ? "black" : "white");
    }}
  }
`;

const globalDecorator: Decorator = (Story, context) => {
  return (
    <ThemeProvider theme={{ ...theme }}>
      <OakThemeProvider
        theme={
          context.globals.theme === "default" ? oakDefaultTheme : oakDarkTheme
        }
      >
        <GlobalStyle fontFamily={lexend.style.fontFamily} />
        <OakThemeStyle theme={context.globals.theme} />
        <div className={lexend.variable}>
          <Story {...context} />
        </div>
        <SpriteSheet />
        <InlineSpriteSheet />
      </OakThemeProvider>
    </ThemeProvider>
  );
};
export const decorators = [
  withThemeFromJSXProvider<ReactRenderer>({
    themes: {
      default: oakDefaultTheme,
      dark: oakDarkTheme,
    },
    defaultTheme: "default",
    Provider: ThemeProvider,
    GlobalStyles: OakGlobalStyle,
  }),
  globalDecorator,
];

/**
 * Runs before every story (before any story-level beforeEach). Resets the
 * Clerk mock and applies `parameters.auth`, e.g. `parameters: { auth: { isSignedIn: false } }`.
 */
export const beforeEach = ({ parameters }: { parameters: Parameters }) => {
  __resetMockAuthState(parameters.auth);

  // In pages-router stories Storybook only mocks `next/router`, but real Next.js also supports `next/navigation`
  // and shared code relies on it.
  if (parameters.nextjs?.appDirectory === false) {
    createNavigation({});
  }
};

export const globalTypes = {};
export const tags = ["autodocs", "autodocs", "autodocs"];
