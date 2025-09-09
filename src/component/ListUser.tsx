import { Card } from "antd";
import React from "react";
import { useNavigate } from "react-router-dom";

export const list = [
  {
    id: 1,
    userName: "Nguyễn Văn A",
    email: "nva@gmail.com",
    address: "Hà Nội",
  },
  {
    id: 2,
    userName: "Nguyễn Văn B",
    email: "nvb@gmail.com",
    address: "Hà Nam",
  },
  {
    id: 1,
    userName: "Nguyễn Văn C",
    email: "nvc@gmail.com",
    address: "Ninh Binh",
  },
];

export const ListUser = () => {
  const navigate = useNavigate();
  return (
    <>
      {list.map((e) => (
        <Card key={e.id} style={{ width: 300 }}>
          <p>Id: {e.id}</p>
          <p>UserName: {e.userName}</p>
          <p>Email: {e.email}</p>
          <p>Address: {e.address}</p>
          <button onClick={() => navigate(`/user-detail/${e.id}`)}>
            Xem chi tiết
          </button>
        </Card>
      ))}
    </>
  );
};
