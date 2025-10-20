import { XCircle, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const PurchaseCancelPage: React.FC = () => {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-dark rounded-lg shadow-lg overflow-hidden position-relative z-10"
      >
        <div className="p-4 p-sm-5">
          <div className="d-flex justify-content-center">
            <XCircle className="text-danger mb-4" size={64} />
          </div>
          <h1 className="h2 text-center text-danger mb-3">Purchase Cancelled</h1>
          <p className="text-muted text-center mb-4">
            Your order has been cancelled. No charges have been made.
          </p>
          <div className="bg-secondary rounded p-3 mb-4">
            <p className="text-muted small text-center">
              If you encountered any issues during the checkout process, please don&apos;t hesitate to
              contact our support team.
            </p>
          </div>
          <div className="d-grid gap-3">
            <Link
              to="/"
              className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center"
            >
              <ArrowLeft className="me-2" size={18} />
              Return to Shop
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PurchaseCancelPage;