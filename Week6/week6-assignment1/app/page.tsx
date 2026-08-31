import { testAction } from "@/app/actions/testaction";
export default function page() {
  return (
   <div className="flex flex-col items-center justify-center p-6 bg-gray-100 rounded-lg max-w-sm mx-auto my-12 gap-3 text-center">
  <h1 className="text-lg font-semibold text-gray-800">
    Click Here to trigger the server action
  </h1>
  <button 
    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
    onClick={testAction}
  >
    Click
  </button>
</div>
  );
}