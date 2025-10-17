// Imports for react, hooks, and MUI table
import { useState, useEffect } from "react";
import "./App.css";
import UseQueryCSVData from "./hooks/useQueryCSVdata";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
} from "@mui/material";

// Typescript interface so useState will know what kind of data will be used.
interface QuindarData {
  station_id: string;
  date: string;
  hour: string;
  num_contacts: number;
  total_bytes_received: number;
  total_bytes_sent: number;
}

function App() {
  const [data, setData] = useState<QuindarData[]>([]);

  // Call to backend to retrieve CSV Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await UseQueryCSVData();
        setData(result);
        //console.log(result);
      } catch (error) {
        console.error("Backend fetch failed:", error);
      }
    };

    fetchData();
  }, []);

  // Display the data in a MUI table
  return (
    <>
      Quindar Satellite Data:
      <Box
        sx={{
          justifyContent: "center",
          mt: 4, // margin top
          width: "75%",
          mx: "auto",
        }}
      >
        <TableContainer
          component={Paper}
          sx={{
            maxHeight: "80vh",
            overflowY: "auto",
          }}
        >
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Station ID</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Hour</TableCell>
                <TableCell>Num Contacts</TableCell>
                <TableCell>Total Bytes Received</TableCell>
                <TableCell>Total Bytes Sent</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.station_id}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.hour}</TableCell>
                  <TableCell>{item.num_contacts}</TableCell>
                  <TableCell>{item.total_bytes_received}</TableCell>
                  <TableCell>{item.total_bytes_sent}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default App;
