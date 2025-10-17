// Hook to test CORS calls from backend

const useTestQueryBackend = async () => {
  try {
    const response = await fetch("http://localhost:8000", {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.error || `HTTP error! Status: ${response.status}`
      );
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error connecting to backend:", err);
    throw err;
  }
};

export default useTestQueryBackend;
