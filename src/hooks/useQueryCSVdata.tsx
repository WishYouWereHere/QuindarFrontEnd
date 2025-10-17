// Hook to call csv data from backend

const useQueryCsvData = async () => {
  try {
    const response = await fetch("http://localhost:8000/get_daily_test_data", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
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

export default useQueryCsvData;
