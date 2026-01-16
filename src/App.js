import React from "react";
import NavBar from "./components/NavBar";
import Name from "./components/Name";
import Description from "./components/Description";
import Price from "./components/Price";
import Image from "./components/Image";
import { Button, Card } from "react-bootstrap";
import Rate from "./components/Rate";

const App = () => {
  /* Declaring userName variable */
  let firstName = "React";
  return (
    <div>
      <NavBar />
      {/* displaying hello username */}
      {/* displaying hello username */}
      {firstName && (
        <img
          style={{
            width: "100px",
            borderRadius: "50%",
            border: "3px solid lightgreen",
            display: "block",
            margin: "auto",
          }}
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwVLdSDmgrZN7TkzbHJb8dD0_7ASUQuERL2A&s"
          alt=""
          className="my-2"
        />
      )}
      <h1 className="text-center py-3">
        Hello {firstName ? firstName : "There!"}
      </h1>
      <div className="container d-flex justify-content-center my-5">
        <Card style={{ width: "18rem" }}>
          <Image />
          <Card.Body>
            <Card.Title>
              <Name />
            </Card.Title>
            <Card.Text>
              <Description />
            </Card.Text>
            <Card.Text>
              <Price />
            </Card.Text>
            <Rate />
            <Button variant="dark">Go somewhere</Button>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default App;
