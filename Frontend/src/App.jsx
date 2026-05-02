// import { RouterProvider } from "react-router-dom";
import AppRouter from "./AppRouter";
import { AuthProvider } from "./features/auth/auth.context.jsx";
import { PostProvider } from "./features/posts/post.context.jsx";
import "./features/shared/global.scss";

function App() {
  return (
    <AuthProvider>
      <PostProvider>
        <AppRouter />;
      </PostProvider>
    </AuthProvider>
  );
}

export default App;
