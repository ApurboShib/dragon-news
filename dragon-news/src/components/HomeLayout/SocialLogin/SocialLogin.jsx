import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithubSquare } from "react-icons/fa";
const SocialLogin = () => {
  return (
    <div>
      <h3 className="font-bold mb-5">Login With </h3>
      <div className="space-y-3">
        <button className="btn w-full btn-outline btn-secondary">
          <FcGoogle size={24} />
          Login with Google
        </button>
        <button className="btn w-full btn-outline btn-primary">
          <FaGithubSquare size={24} /> Login with Github
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;
