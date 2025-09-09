import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import { Home } from "./component/Home";
import { Contact } from "./component/Contact";
import Login from "./component/Login";
import Register from "./component/Register";
import { DefaultPage } from "./component/DefaultPage";
import { Header } from "./component/Header";
import { HomeExersice06 } from "./component/HomeExersice06";
import { Product } from "./component/Product";
import { Detail } from "./component/Detail";
import { HomePage } from "./component/HomePage";
import { CustomLink } from "./component/CustomLink";
import { NotFound } from "./component/NotFound";
import { ListUser } from "./component/ListUser";
import { UserDetail } from "./component/UserDetail";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* bai01,02 */}
        {/* <Route path="/" element={<Home></Home>}></Route> */}
        {/* <Route path="/contact" element={<Contact></Contact>}></Route>{" "} */}
        {/* bai03 */}
        {/* <Route path="/login" element={<Login></Login>}></Route> */}
        {/* bai04 */}
        {/* <Route path="/register" element={<Register></Register>}></Route> */}
        {/* Bai05  */}
        {/* <Route path="*" element={<DefaultPage></DefaultPage>}></Route> */}
        {/* Bai06 */}
        {/* <Route element={<Header></Header>}>
          <Route index element={<HomeExersice06></HomeExersice06>}></Route>
          <Route path="product" element={<Product></Product>}></Route>
          <Route path="detail" element={<Detail></Detail>}></Route>
        </Route> */}
      </Routes>
      {/* bai07  */}
      <Routes>
        {/* <Route path="/" element={<CustomLink></CustomLink>}></Route>
        <Route path="/home-page" element={<HomePage></HomePage>}></Route>
        <Route path="*" element={<NotFound></NotFound>}></Route> */}
      </Routes>
      {/* Bai08  */}
      <Routes>
        <Route path="/" element={<ListUser></ListUser>}></Route>
        <Route
          path="/user-detail/:id"
          element={<UserDetail></UserDetail>}
        ></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
