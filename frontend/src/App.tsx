import { BrowserRouter, Route, Routes } from "react-router";

import Layout from "./Layout";
import FeedPage from "./pages/Feed/FeedPage";
import AboutPage from "./pages/About/AboutPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PostDetailPage from "./pages/Post/PostDetailPage";

const queryClient = new QueryClient()
export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/" Component={Layout}>
                        <Route path="/" Component={FeedPage} />
                        <Route path="/about" Component={AboutPage} />
                        <Route path="/:slug" Component={PostDetailPage} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    );
}
