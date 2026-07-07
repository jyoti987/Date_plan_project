// import { useState } from 'react'
import React, { useState } from "react";
import './App.css'
// import React from 'react';
import { EditOutlined, HeartOutlined, ShareAltOutlined } from '@ant-design/icons';
import { Avatar, Button, Card, Flex, Image, Typography, DatePicker, Select, Row, Col, Popover, message } from 'antd';
import { createStyles } from 'antd-style';
import dog from "./assets/cat.jpg";
import Confetti from "react-confetti";



const { Title } = Typography;
const { Meta } = Card;




const App = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [showDateCard, setShowDateCard] = useState(false);
  const [showFoodCard, setShowFoodCard] = useState(false);
  const [selectedFood, setSelectedFood] = useState("");
  const [showFinalCard, setShowFinalCard] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [showDatePopover, setShowDatePopover] = useState(false);
  const [showTimePopover, setShowTimePopover] = useState(false);
  const [showButtonPopover, setShowButtonPopover] = useState(false);


  const handleSetDate = () => {

    // Dono missing
    if (!selectedDate && !selectedTime) {

      setShowButtonPopover(true);

      setTimeout(() => {
        setShowButtonPopover(false);
      }, 2500);

      return;
    }

    // Sirf date missing
    if (!selectedDate) {

      setShowDatePopover(true);

      setTimeout(() => {
        setShowDatePopover(false);
      }, 2500);

      return;
    }

    // Sirf time missing
    if (!selectedTime) {

      setShowTimePopover(true);

      setTimeout(() => {
        setShowTimePopover(false);
      }, 2500);

      return;
    }

    // Sab sahi hai
    setShowFoodCard(true);
  };

  // const [selectedFood, setSelectedFood] = useState("");
  // const [selectedFood, setSelectedFood] = useState("");
  // const [position, setPosition] = useState({
  //     top: 320,
  //     left: 280,
  //   });

  const [noPosition, setNoPosition] = useState({
    x: 0,
    y: 0,
  });

  const moveNoButton = () => {
    const x = Math.floor(Math.random() * 160) - 80; // -80 to +80
    const y = Math.floor(Math.random() * 160) - 80;

    setNoPosition({
      x,
      y,
    });
  };

  const moveButton = () => {
    setPosition({
      top: Math.random() * (window.innerHeight - 60),
      left: Math.random() * (window.innerWidth - 120),
    });
  };


  return (
    <>
      {accepted && (
        <Confetti
          recycle={false}
          numberOfPieces={300}
        />
      )}
      {!accepted ? (
        <Flex
          justify="center"
          align="center"
          style={{
            height: "100vh",
            background: "#f8d9e6",
          }}
        >
          <Card
            style={{
              width: "90%",
              maxWidth: 500,
              textAlign: "center",
              borderRadius: 20,
              padding: 20,
            }}
          >
            {/* Photo */}
            <Image
              src={dog}
              preview={false}
              width={120}
              style={{
                borderRadius: 20,
                marginBottom: 20,
              }}
            />

            {/* Text */}
            <Title
              level={2}
              style={{
                color: "#7d2954",
                fontSize: "clamp(24px, 5vw, 42px)"
              }}
            >
              🌸 Will you go on a date with me? 🌸
            </Title>


            <Flex
              justify="center"
              gap={50}
              style={{
                marginTop: 30,
                position: "relative",
                height: 60,
              }}
            >
              {/* YES */}
              <Button
                type="primary"
                size="large"
                onClick={() => setAccepted(true)}
                style={{
                  background: "#f78fb3",
                  border: "none",
                  borderRadius: 30,
                  width: "45%",
                  height: 50,
                }}

              >
                YES ❤️
              </Button>

              {/* NO */}

              <Popover
                open={showMessage}
                content={
                  <div style={{ maxWidth: 220 }}>
                    😒 <b>Tumhe pitna hai kya?</b>
                    <br />
                    No pe ungli kyu ja rahi hai? 😤❤️
                  </div>
                }
                placement="top"
              >
                <Button
                  size="large"
                  onClick={() => {
                    setShowMessage(true);

                    // 2 second baad message hide ho jayega
                    setTimeout(() => {
                      setShowMessage(false);
                    }, 2000);
                  }}
                  style={{
                    background: "#b46cf3",
                    color: "#fff",
                    borderRadius: 30,
                    width: "45%",
                    height: 50,
                  }}
                >
                  NO
                </Button>
              </Popover>
            </Flex>
          </Card>


        </Flex>
      ) : !showDateCard ? (
        <Flex
          justify="center"
          align="center"
          style={{
            height: "100vh",
            background: "#f8d9e6"
          }}
        >

          <Card
            style={{
              width: 500,
              textAlign: "center",
              borderRadius: 20,
              padding: 20
            }}
          >

            <Title
              level={2}
              style={{
                color: "#7d2954",
                fontSize: "clamp(24px, 5vw, 42px)"
              }}
            >
              WAIT YOU ACTUALLY SAID YES?? 😭
            </Title>

            <p
              style={{
                fontSize: 22,
                color: "#666"
              }}
            >
              Sahi hai ha bol diya wrna mein hi gussa kr deti 🤭
            </p>

            <Button
              type="primary"
              size="large"
              onClick={() => setShowDateCard(true)}
              style={{
                marginTop: 20,
                background: "#f78fb3",
                borderRadius: 30,
                width: "45%",
                height: 50
              }}
            >
              okay okay! →
            </Button>

          </Card>

        </Flex>

      ) : !showFoodCard ? (
        <Flex
          justify="center"
          align="center"
          style={{
            height: "100vh",
            background: "#f8d9e6",
          }}
        >
          <Card
            style={{
              width: "90%",
              maxWidth: 500,
              textAlign: "center",
              borderRadius: 20,
              padding: 20,
            }}
          >
            <Title level={2}
              style={{
                color: "#7d2954",
                fontSize: "clamp(24px, 5vw, 42px)"
              }}>
              📅 So... when are you free?
            </Title>

            <div style={{ marginTop: 25, textAlign: "left" }}>
              <h3>Pick a Day 📅</h3>

              <Popover
                open={showDatePopover}
                placement="top"
                content="📅 Pehle date select karo, warna kis din milenge? 😏"
              >
                <DatePicker
                  style={{ width: "100%" }}
                  onChange={(date, dateString) => {
                    setSelectedDate(dateString);
                    setShowDatePopover(false); // Date select hote hi popover hide
                  }}
                />
              </Popover>

              <h3 style={{ marginTop: 20 }}>
                What Time? ⏰
              </h3>


              <Popover
                open={showTimePopover}
                placement="top"
                content="⏰ Time bhi bata do, bina time ke kaise aaungi? 🤭"
              >
                <Select
                  placeholder="Select Time"
                  style={{ width: "100%" }}
                  onChange={(value) => {
                    setSelectedTime(value);
                    setShowTimePopover(false); // Time select hote hi hide
                  }}
                  options={[
                    { value: "11 AM", label: "11:00 AM" },
                    { value: "12 PM", label: "12:00 PM" },
                    { value: "1 PM", label: "1:00 PM" },
                    { value: "2 PM", label: "2:00 PM" },
                    { value: "3 PM", label: "3:00 PM" },

                  ]}
                />
              </Popover>



              <Flex justify="center">
                {/* <Button
    type="primary"
    onClick={handleSetDate}
    style={{
      marginTop: 30,
      width: 200,
      height: 50,
      borderRadius: 30,
      background: "#f78fb3",
    }}
  >
    Set the Date! ❤️
  </Button> */}


                <Popover
                  open={showButtonPopover}
                  placement="top"
                  content="😂 Itni bhi jaldi kya hai? Pehle date aur time to select kar lo!"
                >
                  <Button
                    type="primary"
                    onClick={handleSetDate}
                    style={{
                      marginTop: 30,
                      width: 200,
                      height: 50,
                      borderRadius: 30,
                      background: "#f78fb3",
                    }}
                  >
                    Set the Date ❤️
                  </Button>
                </Popover>
              </Flex>
            </div>
          </Card>
        </Flex>
      ) : !showFinalCard ? (
        <Flex
          justify="center"
          align="center"
          style={{
            height: "100vh",
            background: "#f8d9e6",
          }}
        >
          <Card
            style={{
              width: "90%",
              maxWidth: 650,
              textAlign: "center",
              borderRadius: 20,
              padding: 20,
            }}
          >
            <Title level={2}
              style={{
                color: "#7d2954",
                fontSize: "clamp(24px, 5vw, 42px)"
              }}>
              🍽️ What are we feeling? ✨
            </Title>

            <h3 style={{
                color: "#7d2954",
              }}>Pick your vibe</h3>


            <Row gutter={[16, 16]}>
              <Col span={8}>
                <Card hoverable onClick={() => {
                  setSelectedFood("Pizza");
                  setShowFinalCard(true);
                }} style={{ textAlign: "center", borderRadius: 15 }}>
                  <div style={{ fontSize: "30px" }}>🍕</div>
                  <h3>Pizza</h3>
                </Card>
              </Col>

              <Col span={8}>
                <Card hoverable onClick={() => {
                  setSelectedFood("KFC Chicken");
                  setShowFinalCard(true);
                }} style={{ textAlign: "center", borderRadius: 15 }}>
                  <div style={{ fontSize: "30px" }}>🍗</div>
                  <h3>KFC Chicken</h3>
                </Card>
              </Col>

              <Col span={8}>
                <Card hoverable onClick={() => {
                  setSelectedFood("Burger");
                  setShowFinalCard(true);
                }} style={{ textAlign: "center", borderRadius: 15 }}>
                  <div style={{ fontSize: "30px" }}>🍔</div>
                  <h3>Burger</h3>
                </Card>
              </Col>

              <Col span={8}>
                <Card hoverable onClick={() => {
                  setSelectedFood("Pasta");
                  setShowFinalCard(true);
                }} style={{ textAlign: "center", borderRadius: 15 }}>
                  <div style={{ fontSize: "30px" }}>🍝</div>
                  <h3>Pasta</h3>
                </Card>
              </Col>

              <Col span={8}>
                <Card hoverable onClick={() => {
                  setSelectedFood("Tacos");
                  setShowFinalCard(true);
                }} style={{ textAlign: "center", borderRadius: 15 }}>
                  <div style={{ fontSize: "30px" }}>🌮</div>
                  <h3>Tacos</h3>
                </Card>
              </Col>

              <Col span={8}>
                <Card hoverable onClick={() => {
                  setSelectedFood("South Indian");
                  setShowFinalCard(true);
                }} style={{ textAlign: "center", borderRadius: 15 }}>
                  <div style={{ fontSize: "20px" }}>🥘</div>
                  <h3>South Indian</h3>
                </Card>
              </Col>
            </Row>
          </Card>
        </Flex>
      ) : (
        <Flex
          justify="center"
          align="center"
          style={{
            height: "100vh",
            background: "#f8d9e6"
          }}
        >
          <Card
            style={{
              width: "90%",
              maxWidth: 650,
              textAlign: "center",
              borderRadius: 20,
              padding: 20,
            }}
          >
            <Title
              level={2}
              style={{
                color: "#7d2954",
                fontSize: "clamp(24px, 5vw, 42px)"
              }}
            >
              Glad you didn't say no ❤️
            </Title>
            <Title level={2}
              style={{
                color: "#7d2954",
                fontSize: "clamp(24px, 5vw, 42px)"
              }}>
              ❤️ Date Confirmed ❤️
            </Title>

            <h2>
              Thank You 😊
            </h2>

            <p>
              📅 Date :
              <b> {selectedDate}</b>
            </p>

            <p>
              ⏰ Time :
              <b> {selectedTime}</b>
            </p>

            <p>
              🍽 Food :
              <b> {selectedFood}</b>
            </p>

            <h3>
              Can't wait to see you 💖
            </h3>

            <div
              style={{
                fontSize: 30
              }}
            >
              ❤️ ❤️ ❤️ ❤️ ❤️
            </div>
          </Card>
        </Flex>
      )}
    </>
  );
};
export default App;
