import React, { useEffect, useState } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  children,
  footer,
}) => {
  const [visible, setVisible] = useState(open);

  // Animate modal when opening/closing
  useEffect(() => {
    if (open) {
      setVisible(true);
    } else {
      setTimeout(() => setVisible(false), 300); // Delay for smooth exit animation
    }
  }, [open]);

  if (!visible) return null; // Hide modal when closed

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 transition-opacity ${
        open ? "opacity-100" : "opacity-0"
      }`}
      onClick={onClose} // ✅ Close modal when clicking outside
    >
      {/* Modal Content */}
      <div
        className={`bg-white rounded-lg shadow-lg p-6 max-w-lg w-full transition-transform ${
          open ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        } duration-300`}
        onClick={(e) => e.stopPropagation()} // ✅ Prevent closing when clicking inside
      >
        {/* Title */}
        {title && <h2 className="text-xl font-bold mb-4">{title}</h2>}

        {/* Modal Body */}
        <div className="mb-4">{children}</div>

        {/* Modal Footer */}
        <div className="mt-4 flex justify-end space-x-2">
          {footer ? (
            footer // ✅ Custom footer (buttons)
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-all"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
