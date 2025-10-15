import React, { useContext, useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import axios from "axios";
import MyContext from "MyContext"


// react-bootstrap components
import {
    Badge,
    Button,
    Card,
    Navbar,
    Nav,
    Container,
    Row,
    Col,
} from "react-bootstrap";
import Ongoingprojects from "./Ongoingprojects";
import Closedprojects from "./Closedprojects";
import { ClosedCaptionDisabledSharp } from "@mui/icons-material";
import ActiveBids from "./ActiveBids";
import ClosedBids from "./ClosedBids";

function Bids() {
    const history = useHistory();
    const { endPointUrl, Token } = useContext(MyContext);
    const [activeBid, setActiveBid] = useState([]);
    const [closedBid, setClosedBid] = useState([])
    const [activeCard, setActiveCard] = useState("ongoing");
    const [showActiveBids, setShowActiveBids] = useState(true);
    const [showClosedBids, setShowClosedBids] = useState(false);

    const count = async () => {
        try {
            const { data } = await axios.post(endPointUrl + "/user/getAllBidsByStatus", {
                Token, status: "Active"
            });
            setActiveBid(data.data);
            console.log(data.data);
        } catch (error) {
            console.log("Error while get active bids", error);
        }

        try {
            const { data } = await axios.post(endPointUrl + "/user/getAllBidsByStatus", {
                Token, status: "Closed"
            });
            setClosedBid(data.data);

            console.log(data.data);
        } catch (error) {
            console.log("Error while get active bids", error);
        }
    };

    useEffect(() => {
        count();
    }, []);

    const navigateToongoingprojects = () => {
        // history.push("/admin/Published-Jobs"); 
        setShowActiveBids(true);
        setShowClosedBids(false);
        setActiveCard("ongoing");
    };
    const navigateToclosedprojects = () => {
        setShowClosedBids(true);
        setShowActiveBids(false);
        setActiveCard("closed");
    };


    return (
        <>
            <Container fluid>
                <Row>
                    <Col lg="6" sm="12">
                        <Card className={`card-stats ${activeCard === "ongoing" ? "active" : ""}`} onClick={navigateToongoingprojects} style={{ borderBottom: activeCard === "ongoing" ? "4px solid #07b273" : "" }}>
                            <Card.Body>
                                <Row>
                                    <Col xs="4">
                                        <div className="icon-big text-center icon-warning">
                                            <i className="nc-icon nc-chart text-warning"></i>
                                        </div>
                                    </Col>
                                    <Col sm="7">
                                        <div className="numbers">
                                            <p className="card-category">Active Bids</p>
                                            <Card.Title as="h3">{activeBid.length}</Card.Title>
                                        </div>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col lg="6" sm="12">
                        <Card className={`card-stats ${activeCard === "closed" ? "active" : ""}`} onClick={navigateToclosedprojects} style={{ borderBottom: activeCard === "closed" ? "4px solid #07b273" : "" }}>
                            <Card.Body>
                                <Row>
                                    <Col xs="4">
                                        <div className="icon-big text-center icon-warning">
                                            <i className="nc-icon nc-chart text-warning"></i>
                                        </div>
                                    </Col>
                                    <Col sm="7">
                                        <div className="numbers">
                                            <p className="card-category">Closed Bids</p>
                                            <Card.Title as="h3">{closedBid.length}</Card.Title>
                                        </div>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
            <Container fluid className="projecttable">
                {showActiveBids && <ActiveBids activeBid={activeBid} />}
                {showClosedBids && <ClosedBids closedBid={closedBid} />}

            </Container>
        </>
    );
}

export default Bids;
