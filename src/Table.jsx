import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";


const columns = [
  { field: "id", headerName: "ID", width: 30 },
  { field: "timestamp", headerName: "Time Stamp", width: 120 },
  { field: "level", headerName: "Level", width: 130 },
  { field: "component", headerName: "Component", width: 130 },
  { field: "host", headerName: "Host", width: 150 },
  { field: "requestid", headerName: "Request ID", width: 150 },
  { field: "message", headerName: "Message", width: 150 },
];

const rows = [
  {
    id: 5,
    timestamp: "01:05",
    level: "WARN",
    component: "worker",
    host: "web01",
    requestid: "105",
    message: "msg5",
  },
  {
    id: 4,
    timestamp: "01:04",
    level: "INFO",
    component: "worker",
    host: "web01",
    requestid: "104",
    message: "msg4",
  },
  {
    id: 3,
    timestamp: "01:03",
    level: "DEBUG",
    component: "database",
    host: "web01",
    requestid: "103",
    message: "msg3",
  },
  
  
  {
    id: 2,
    timestamp: "01:02",
    level: "WARN",
    component: "worker",
    host: "web01",
    requestid: "102",
    message: "msg2",
  },
  {
    id: 1,
    timestamp: "01:01",
    level: "INFO",
    component: "worker",
    host: "web01",
    requestid: "101",
    message: "msg1",
  },
];

const paginationModel = { page: 0, pageSize: 5 };

export default function Table() {
  return (
    <Paper sx={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[5, 10]}
        sx={{ border: 0 }}
      />
    </Paper>
  );
}