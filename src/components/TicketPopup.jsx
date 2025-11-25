import { useEffect, useState } from 'react';

const PAYSTACK_LINK = 'https://paystack.com/buy/the-singles-affair-regular-ticket-kes-1000';

function TicketPopup({ isOpen = false, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleCancel = () => {
    if (typeof onClose === 'function') {
      onClose();
    }
  };

  const handleGetTicket = () => {
    window.open(PAYSTACK_LINK, '_blank');
    if (typeof onClose === 'function') {
      onClose();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[2000] flex items-center justify-center bg-black/70 px-4 sm:px-6 transition-opacity duration-500 ease-out ${
        visible ? 'opacity-100 backdrop-blur-[2px]' : 'opacity-0 backdrop-blur-0'
      }`}
      aria-modal="true"
      role="dialog"
    >
      <div
        className={`w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl transform transition-all duration-500 ease-out [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
          visible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-3'
        }`}
      >
        <img
          src="/img/The Single's Affair Event.png" // Replace this image source as needed
          alt="The Singles Affair Ticket"
          className="block w-full h-auto object-contain"
        />
        <div className="p-6 space-y-4">
          <h2 className="text-xl md:text-2xl font-semibold text-center text-gray-900">
            {/* Edit the title here */}
            The Singles Affair - Regular Ticket
          </h2>
          <p className="text-sm md:text-base text-gray-600 text-center leading-relaxed">
            {/* Update the description here */}
            Secure your spot for The Singles Affair. Regular ticket: KES 1,000.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={handleCancel}
              className="w-full sm:w-auto rounded-lg bg-gray-200 px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleGetTicket}
              className="w-full sm:w-auto rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Get Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TicketPopup;
