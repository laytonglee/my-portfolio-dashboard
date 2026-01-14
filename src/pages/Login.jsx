import { Button, message } from "antd";
import { GoogleOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { signInWithGoogle, logOut } from "../services/auth";

const Login = () => {
  const navigate = useNavigate();

  const fetchUserRole = async (uid) => {
    const docRef = doc(db, "users", uid);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? docSnap.data().role : null;
  };

  const handleLogin = async () => {
    try {
      const user = await signInWithGoogle();
      const role = await fetchUserRole(user.uid);

      if (role !== "admin") {
        await logOut();
        message.error("You are not authorized to access the dashboard.");
        return;
      }

      message.success(`Welcome, ${user.displayName || "Admin"}!`);
      navigate("/dashboard");
    } catch (error) {
      console.error("Google login error:", error);
      message.error("Google login failed. Try again.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-black">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Sign in to admin account
            </p>
          </div>
          <Button
            type="primary"
            icon={<GoogleOutlined />}
            size="large"
            onClick={handleLogin}
            className="h-12 w-full rounded-lg border border-gray-300 bg-white font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 hover:shadow"
          >
            Continue with Google
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Login;
