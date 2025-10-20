import { ArrowRight, CheckCircle, HandHeart } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Confetti from "react-confetti";
import { useGlobalContext } from "../context/globalContext"; // Replace with your global context path

const PurchaseSuccessPage: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { removeAllFromCart, createCheckoutSession } = useGlobalContext();

  useEffect(() => {
    const handleCheckoutSuccess = async (sessionId: string) => {
      try {
        await createCheckoutSession({ sessionId }); // Use global context function
        removeAllFromCart(); // Use global context function
      } catch (error) {
        console.error(error);
        setError("Failed to process payment. Please try again.");
      } finally {
        setIsProcessing(false);
      }
    };

    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    if (sessionId) {
      handleCheckoutSuccess(sessionId);
    } else {
      setIsProcessing(false);
      setError("No session ID found in the URL.");
    }
  }, [removeAllFromCart, createCheckoutSession]);

  if (isProcessing) {
    return <div className="text-center mt-5">Processing...</div>;
  }

  if (error) {
    return <div className="text-center mt-5 text-danger">Error: {error}</div>;
  }

  return (
    <div className="h-screen d-flex align-items-center justify-content-center px-4">
      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        gravity={0.1}
        style={{ zIndex: 99 }}
        numberOfPieces={700}
        recycle={false}
      />

      <div className="max-w-md w-full bg-dark rounded-lg shadow-lg overflow-hidden position-relative z-10">
        <div className="p-4 p-sm-5">
          <div className="d-flex justify-content-center">
            <CheckCircle className="text-success mb-4" size={64} />
          </div>
          <h1 className="h2 text-center text-success mb-3">Purchase Successful!</h1>
          <p className="text-muted text-center mb-3">
            Thank you for your order. We're processing it now.
          </p>
          <p className="text-success text-center small mb-4">
            Check your email for order details and updates.
          </p>
          <div className="bg-secondary rounded p-3 mb-4">
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted small">Order number</span>
              <span className="text-success small fw-bold">#12345</span>
            </div>
            <div className="d-flex justify-content-between">
              <span className="text-muted small">Estimated delivery</span>
              <span className="text-success small fw-bold">3-5 business days</span>
            </div>
          </div>

          <div className="d-grid gap-3">
            <button
              className="btn btn-success w-100 d-flex align-items-center justify-content-center"
              disabled
            >
              <HandHeart className="me-2" size={18} />
              Thanks for trusting us!
            </button>
            <Link
              to="/"
              className="btn btn-outline-success w-100 d-flex align-items-center justify-content-center"
            >
              Continue Shopping
              <ArrowRight className="ms-2" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseSuccessPage;