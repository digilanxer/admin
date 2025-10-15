// import React, { useContext, useState, useEffect } from 'react';
// import axios from 'axios';
// import MyContext from "MyContext";
// import { message } from "antd";

// // react-bootstrap components
// import {
//     Button,
//     Card,
//     Form,
//     Container,
//     Row,
//     Col
// } from "react-bootstrap";

// function PaymentsSetting() {
//     // const [formData, setFormData] = useState(initialFormData);
//     const { endPointUrl, Token } = useContext(MyContext);
//     const [settings, setSettings] = useState({
//     });

//     const generalsetting = async () => {
//         try {
//             const { data } = await axios.post(endPointUrl + "/fetchSettings", {
//                 Token,
//             });
//             setSettings(data.data[0]);
//             console.log(settings);
//         } catch {
//             console.log('Fetching settings failed:', error);
//         }
//     };
//     useEffect(() => {
//         generalsetting();
//     }, []);

//     const handleFormSubmit = async (e) => {
//         e.preventDefault();

//         try {
//             await axios.post(endPointUrl + '/updateSettings', {
//                 Token,
//                 ...settings,
//             });
//             message.success("Settings Updated Successfully");
//             console.log('Settings updated successfully');
//         } catch (error) {
//             console.log('Updating settings failed:', error);
//         }
//     };

//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setSettings((prevSettings) => ({
//             ...prevSettings,
//             [name]: value,
//         }));
//     };


//     return (
//         <>
//             <Container fluid>
//                 <Row>
//                     <Col md="12">
//                         <Card>
//                             <Card.Header>
//                                 <Card.Title as="h2">Update Settings</Card.Title>
//                             </Card.Header>
//                             <Card.Body>
//                                 <Form onSubmit={handleFormSubmit}>
//                                     <Row>
//                                         <Col className="pr-1" md="6">
//                                             <Form.Group>
//                                                 <label>Percentage from Payment</label>
//                                                 <Form.Control
//                                                     name="PercentagePayment"
//                                                     value={settings?.Priceperbid}
//                                                     placeholder="Percentage from Payment"
//                                                     type="number"
//                                                     onChange={handleInputChange}
//                                                 ></Form.Control>
//                                             </Form.Group>
//                                         </Col>
//                                         <Col>
//                                             <Button
//                                                 className="btn-fill pull-right pull-bottom"
//                                                 type="submit"
//                                                 variant="info"
//                                                 style={{ backgroundColor: "#07b274" }}
//                                             >
//                                                 Update Profile
//                                             </Button>
//                                         </Col>
//                                     </Row>
//                                     <div className="clearfix"></div>
//                                 </Form>
//                             </Card.Body>
//                         </Card>
//                     </Col>
//                 </Row>
//             </Container>
//         </>
//     )
// };

// export default PaymentsSetting;