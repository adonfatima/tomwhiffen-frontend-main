import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import routes from "./routes/Routes.tsx";
import { Provider } from "react-redux";
import { MantineProvider } from "@mantine/core"; //  import MantineProvider
import "@mantine/core/styles.css"; //  import Mantine styles
import "@mantine/tiptap/styles.css";
import { store } from "./redux/store.ts";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider>
      <Provider store={store}>
        <RouterProvider router={routes} />
        <Toaster richColors position="top-right" />
      </Provider>
    </MantineProvider>
  </StrictMode>
);
