import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { ZIM } from "zego-zim-web";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

function App() {
  const zpRef = useRef(null);
  const [openModal, setOpenModal] = useState(false);
  const [callUserID, setCallUserID] = useState("");

  // User identity
  const userID = "user" + Math.floor(Math.random() * 1000);
  const userName = "react_" + userID;

  // Zego credentials
  const appID = 1558008502;
  const serverSecret = "e931e7745cfecead6e02e6c2f180a89e";

  // Generate token
  const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    null,
    userID,
    userName
  );

  useEffect(() => {
    const zp = ZegoUIKitPrebuilt.create(TOKEN);
    zpRef.current = zp;

    // Add ZIM plugin
    zp.addPlugins({ ZIM });
  }, [TOKEN]);

  // Send call invitation
  function sendInvite() {
    if (!callUserID) return alert("Please enter User ID!");

    const targetUser = {
      userID: callUserID,
      userName: callUserID,
    };

    zpRef.current
      .sendCallInvitation({
        callees: [targetUser],
        callType: ZegoUIKitPrebuilt.InvitationTypeVideoCall,
        timeout: 60,
      })
      .then((res) => console.log("Call Sent:", res))
      .catch((err) => console.warn(err));

    setOpenModal(false);
    setCallUserID("");
  }

  return (
    <div className="w-full h-screen bg-gradient-to-b from-[#1a2229] to-black flex justify-center items-center px-4">

      {/* Main Container */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-[#232b33] rounded-2xl shadow-xl p-10 w-full max-w-md text-center"
      >
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-white text-4xl font-bold mb-8"
        >
          ZEGO Video Call
        </motion.h1>

        {/* Invite Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => setOpenModal(true)}
          className="px-8 py-4 bg-blue-600 text-white text-lg rounded-xl font-medium shadow-lg hover:bg-blue-700 transition"
        >
          Invite User
        </motion.button>

        <p className="text-gray-300 mt-6 text-sm">Your ID: {userID}</p>
      </motion.div>

      {/* Input Modal */}
      <AnimatePresence>
        {openModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black bg-opacity-60 flex justify-center items-center"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="bg-[#2f3942] p-8 rounded-xl w-80"
            >
              <h2 className="text-white text-xl font-semibold mb-4">
                Enter User ID
              </h2>

              <input
                value={callUserID}
                onChange={(e) => setCallUserID(e.target.value)}
                placeholder="Enter another user's ID"
                className="w-full px-4 py-2 rounded-lg outline-none mb-4 bg-gray-700 text-white"
              />

              <div className="flex gap-4">
                <button
                  onClick={sendInvite}
                  className="flex-1 py-2 bg-blue-500 rounded-lg text-white hover:bg-blue-600"
                >
                  Invite
                </button>

                <button
                  onClick={() => setOpenModal(false)}
                  className="flex-1 py-2 bg-red-500 rounded-lg text-white hover:bg-red-600"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
