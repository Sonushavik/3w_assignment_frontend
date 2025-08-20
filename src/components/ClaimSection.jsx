import React, { useState } from "react";
import Confetti from "react-confetti";

export default function ClaimSection({ onClaim, disabled, lastAward, user }) {
  const [celebrate, setCelebrate] = useState(false);

  const handleClaim = async () => {
    await onClaim();
    setCelebrate(true);

    // Stop celebration after 3s
    setTimeout(() => setCelebrate(false), 5000);
  };

  return (
    <div   style={{ position: "relative" }}>
      <button onClick={handleClaim} disabled={disabled}>
        Claim  Points
      </button>

      {celebrate && <Confetti />}

      {lastAward && user && (
        <div className="notice">
          Awarded <b>{lastAward.points}</b> points to <b>{lastAward.name}</b>.<br/>
          New total: <b>{user.totalPoints}</b>  
        </div>
      )}
    </div>
  );
}
