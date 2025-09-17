import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    // Color Thief Palette from getdiscovr.ai
    primary: {
      50: "#E9FFF6",
      100: "#C7F9E9",
      200: "#96F0D3",
      300: "#62E2BB",
      400: "#42D4AA",
      500: "#34A87F", // Main teal/green
      600: "#2A8A69",
      700: "#1E6D4F", // Dark green
      800: "#184D39",
      900: "#0F2E22",
    },
    secondary: {
      50: "#EFECFF",
      100: "#DCD5FF",
      200: "#C2B7FF",
      300: "#A89AFF",
      400: "#847CFF",
      500: "#5344E8", // Bright purple/indigo
      600: "#4032C0",
      700: "#3226A0",
      800: "#251B73",
      900: "#171245",
    },
    accent: {
      50: "#F5F1EE",
      100: "#EBE2DD",
      200: "#DACEC7",
      300: "#CABAB0",
      400: "#BDB1AB", // Light grayish brown/taupe
      500: "#A99990",
      600: "#968373",
      700: "#7D6C5C",
      800: "#5D4F43",
      900: "#3D332C",
    },
    neutral: {
      50: "#F2F2F2",
      100: "#E6E6E6",
      200: "#CCCCCC",
      300: "#B3B3B3",
      400: "#999999",
      500: "#696767", // Medium gray
      600: "#4D4D4D",
      700: "#333333",
      800: "#1A1A1A",
      900: "#121212", // Very dark gray/black
    },
    background: {
      dark: "#121212", // Very dark gray/black
      darker: "#0A0A0A",
      card: "#1D1D1D",
      gradient: "linear-gradient(to right, #121212, #1A1A1A)",
    },
  },
  styles: {
    global: {
      body: {
        bg: "background.dark",
        color: "white",
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: "medium",
        borderRadius: "md",
        _hover: {
          transform: "translateY(-2px)",
          boxShadow: "lg",
        },
        _active: {
          transform: "translateY(0)",
        },
        transition: "all 0.2s",
      },
      variants: {
        solid: {
          bg: "primary.500",
          color: "white",
          _hover: {
            bg: "primary.400",
          },
        },
        secondary: {
          bg: "secondary.500",
          color: "white",
          _hover: {
            bg: "secondary.400",
          },
        },
        accent: {
          bg: "accent.400",
          color: "neutral.900",
          _hover: {
            bg: "accent.300",
          },
        },
        outline: {
          borderColor: "primary.500",
          color: "primary.500",
          _hover: {
            bg: "primary.500",
            color: "white",
          },
        },
        ghost: {
          color: "primary.500",
          _hover: {
            bg: "primary.500",
            color: "white",
          },
        },
      },
    },
    Card: {
      baseStyle: {
        container: {
          bg: "background.card",
          borderRadius: "xl",
          borderColor: "whiteAlpha.200",
          overflow: "hidden",
          backdropFilter: "blur(10px)",
        },
      },
      variants: {
        elevated: {
          container: {
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
            borderWidth: "1px",
            borderColor: "whiteAlpha.200",
            bg: "background.card",
          },
        },
        outline: {
          container: {
            borderWidth: "1px",
            borderColor: "whiteAlpha.200",
            bg: "background.card",
          },
        },
        gradient: {
          container: {
            bgGradient: "linear(to-r, neutral.900, background.card)",
            borderColor: "whiteAlpha.200",
          },
        },
      },
    },
    Heading: {
      baseStyle: {
        color: "white",
        fontWeight: "bold",
      },
    },
    Badge: {
      baseStyle: {
        bg: "accent.400",
        color: "neutral.900",
      },
    },
  },
  config: {
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
});

export default theme;
