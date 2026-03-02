import StarRating from "./StarRating";

export default function ReviewModal({ close }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-96">
        <h3 className="text-xl font-bold mb-4">Submit Review</h3>

        <StarRating />

        <textarea
          className="w-full mt-4 border rounded-lg p-2"
          placeholder="Write feedback..."
        />

        <div className="flex justify-end gap-2 mt-4">
          <button onClick={close} className="px-4 py-2 bg-gray-300 rounded">
            Cancel
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}