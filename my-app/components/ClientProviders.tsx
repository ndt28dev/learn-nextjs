"use client";

import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { MantineProvider, createTheme } from "@mantine/core";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const theme = createTheme({
  fontFamily: "Open Sans, sans-serif",
  fontSizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    lg: "1.25rem",
    xl: "1.5rem",
  },
  colors: {
    brand: [
      "#f0f5ff",
      "#d9e6ff",
      "#b3c8ff",
      "#8caaff",
      "#669cff",
      "#4d8cff",
      "#3377ff",
      "#1a61ff",
      "#004cff",
      "#0033cc",
    ],
  },
});

const queryClient = new QueryClient();

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <MantineProvider theme={theme}>{children}</MantineProvider>
      </QueryClientProvider>
    </Provider>
  );
}
