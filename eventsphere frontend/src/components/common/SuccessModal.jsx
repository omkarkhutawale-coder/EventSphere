import React from "react";
import { FaCheckCircle, FaCoins, FaLock } from "react-icons/fa";

const SuccessModal = ({ show, title, message, buttonText, onConfirm, showCoinFlip = false, subDetails = null }) => {
  if (!show) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{
        backgroundColor: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(10px)",
        zIndex: 1055,
      }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg rounded-4 text-center p-4 p-md-5 bg-white position-relative overflow-hidden">
          {/* Animated 3D Spinning Gold Coin or Green Checkmark Icon */}
          <div className="mb-4 d-inline-flex align-items-center justify-content-center mx-auto">
            {showCoinFlip ? (
              <div className="coin-flip-container position-relative p-2">
                <div className="gold-coin-3d shadow-lg d-flex align-items-center justify-content-center">
                  <span className="fw-extrabold text-white" style={{ fontSize: "44px", textShadow: "0 3px 6px rgba(0,0,0,0.4)" }}>₹</span>
                </div>
              </div>
            ) : (
              <div
                className="rounded-circle bg-success bg-opacity-10 p-4 text-success d-flex align-items-center justify-content-center shadow-sm"
                style={{
                  width: "100px",
                  height: "100px",
                  animation: "pulseCheck 1.2s infinite alternate",
                }}
              >
                <FaCheckCircle size={64} className="text-success" />
              </div>
            )}
          </div>

          <h3 className="fw-bold text-dark mb-2">{title || "Success!"}</h3>
          <p className="text-muted fs-6 mb-3">{message || "Operation completed successfully."}</p>

          {subDetails && (
            <div className="p-3 bg-light rounded-4 border mb-4 text-start small shadow-sm">
              {subDetails}
            </div>
          )}

          <button
            className="btn btn-success btn-lg rounded-pill px-5 py-3 fw-bold shadow"
            onClick={onConfirm}
          >
            {buttonText || "Continue →"}
          </button>

          <div className="mt-3">
            <small className="text-muted font-monospace" style={{ fontSize: "11px" }}>
              🔒 PCI-DSS Compliant Gateway • Verified Banking Transaction
            </small>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulseCheck {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(25, 135, 84, 0.4); }
          100% { transform: scale(1.05); box-shadow: 0 0 0 20px rgba(25, 135, 84, 0); }
        }
        @keyframes coinFlip3D {
          0% { transform: rotateY(0deg) rotateX(0deg) scale(0.85); }
          50% { transform: rotateY(720deg) rotateX(360deg) scale(1.25); filter: drop-shadow(0 0 15px #f59e0b); }
          100% { transform: rotateY(1440deg) rotateX(720deg) scale(1); }
        }
        .gold-coin-3d {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #d97706 100%);
          border: 5px solid #fef08a;
          box-shadow: 0 0 30px rgba(245, 158, 11, 0.8), inset 0 0 15px rgba(255, 255, 255, 0.9);
          animation: coinFlip3D 2.2s cubic-bezier(0.4, 0.2, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default SuccessModal;
