import React from "react";
import { useParams } from "react-router-dom";
import { list } from "./ListUser";
import { Card } from "antd";

export const UserDetail = () => {
  const { id } = useParams();

  const findUser = list.find((e) => e.id === Number(id));
  return (
    <>
      <Card key={findUser?.id} style={{ width: 300 }}>
        <p>Id: {findUser?.id}</p>
        <p>UserName: {findUser?.userName}</p>
        <p>Email: {findUser?.email}</p>
        <p>Address: {findUser?.address}</p>
        <button>Xem chi tiết</button>
      </Card>
    </>
  );
};
