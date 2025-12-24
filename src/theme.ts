import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        gray: {
          50: { value: "#f9f9f9" },
          100: { value: "#ededed" },
          200: { value: "#d3d3d3" },
          300: { value: "#b3b3b3" },
          400: { value: "#a0a0a0" },
          500: { value: "#898989" },
          600: { value: "#6c6c6c" },
          700: { value: "#202020" },
          800: { value: "#121212" },
          900: { value: "#111" },
        },
      },
    },
    semanticTokens: {
      colors: {
        // Background colors
        "bg": {
          value: { _light: "white", _dark: "{colors.gray.900}" },
        },
        "bg.canvas": {
          value: { _light: "{colors.gray.50}", _dark: "{colors.gray.900}" },
        },
        "bg.surface": {
          value: { _light: "white", _dark: "{colors.gray.800}" },
        },
        "bg.panel": {
          value: { _light: "{colors.gray.100}", _dark: "{colors.gray.800}" },
        },
        "bg.subtle": {
          value: { _light: "{colors.gray.100}", _dark: "{colors.gray.700}" },
        },
        "bg.muted": {
          value: { _light: "{colors.gray.100}", _dark: "{colors.gray.800}" },
        },

        // Border colors
        "border": {
          value: { _light: "{colors.gray.200}", _dark: "{colors.gray.700}" },
        },
        "border.subtle": {
          value: { _light: "{colors.gray.200}", _dark: "{colors.gray.700}" },
        },
        "border.emphasized": {
          value: { _light: "{colors.gray.300}", _dark: "{colors.gray.600}" },
        },

        // Text colors
        "fg": {
          value: { _light: "{colors.gray.900}", _dark: "{colors.gray.100}" },
        },
        "fg.muted": {
          value: { _light: "{colors.gray.600}", _dark: "{colors.gray.400}" },
        },
        "fg.subtle": {
          value: { _light: "{colors.gray.500}", _dark: "{colors.gray.500}" },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);