import React from "react";
import { Button, Form, Input } from "antd";
import { Link } from "react-router-dom";

const Login: React.FC = () => (
  <Form
    name="basic"
    initialValues={{ remember: true }}
    autoComplete="off"
    style={{ textAlign: "center", width: "40%", flex: "flex" }}
    layout="vertical"
  >
    <h1>Login account</h1>
    <Form.Item
      label="Your email"
      name=""
      rules={[{ required: true, message: "Please input your Your email!" }]}
    >
      <Input placeholder="name@company.com" />
    </Form.Item>

    <Form.Item
      label="Password"
      name="password"
      rules={[{ required: true, message: "Please input your password!" }]}
    >
      <Input.Password placeholder="..........." />
    </Form.Item>

    <Form.Item label={null}>
      <Button type="primary" htmlType="submit">
        Login an account
      </Button>
    </Form.Item>

    <p>
      Already have an account? <Link to="/register">Register here</Link>
    </p>
  </Form>
);

export default Login;
