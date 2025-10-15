import { useState, useEffect, useContext } from "react";
import { Card, Form, Container, Row, Col } from "react-bootstrap";
import Selectant from 'react-select';
import axios from 'axios';
import { message } from "antd";
import MyContext from "MyContext";
import TimezoneSelect from "react-timezone-select";

function PartnerWithUs() {
    const { endPointUrl, Token } = useContext(MyContext);
    const [name, setName] = useState('')
    const [companyName, setCompanyName] = useState('')
    const [password, setPassword] = useState('')
    const [rePassword, setRePassword] = useState('')
    const [email, setEmail] = useState('')
    const [phoneNumber, setPhoneNumber] = useState('')
    const [establishment, setEstablishment] = useState('')
    const [companyPhoneNumber, setCompanyPhoneNumber] = useState('')
    const [numberOfEmployees, setNumberOfEmployees] = useState('')
    const [location, setLocation] = useState('')
    const [timeZone, setTimeZone] = useState('')
    const [languages, setLanguages] = useState([]);
    const [numberOfOffices, setNumberOfOffices] = useState('')
    const [hourlyRate, setHourlyRate] = useState('')
    const [servicesOffered, setServicesOffered] = useState('')
    const [technologyOffered, setTechnologyOffered] = useState('')
    const [description, setDescription] = useState('')
    const [logo, setLogo] = useState('')
    const [portfolio, setPortfolio] = useState('')
    const [websiteURL, setWebsiteURL] = useState('')
    const [socialMediaPresence, setSocailMediaPresence] = useState('')
    const [yearlyRevenue, setYearlyRevenue] = useState('')
    const [industryBasedRevenue, setIndustryBasedRevenue] = useState('')
    const [clientBasedRevenue, setClientBasedRevenue] = useState('')
    const [languageMAster, setLanguagaeMaster] = useState([]);
    const [error, setError] = useState({})
    const [selectedTimezone, setSelectedTimezone] = useState('')
    const [officeLocations, setOfficeLocations] = useState({})

    const LanguageMAster = async () => {
        try {
            const { data } = await axios.post(endPointUrl + "/Admin/getalllanguage", {
                Token,
            });
            if (data && data.data && Array.isArray(data.data)) {
                const languageNames = data.data.map((item) => ({
                    value: item.Name,
                    label: item.Name,
                }));
                setLanguagaeMaster(languageNames);
            } else {
                console.log('Failed to fetch language. Data may be empty or not in the expected format.');
            }
        } catch (error) {
            console.log('Failed to fetch skills:', error);
        }
    };

    const handleLanguageSelect = (selectedOption) => {
        setLanguages(selectedOption);
    };


    function handleError(label, error) {
        setError((prev) => ({ ...prev, [label]: error }))
    }


    function validate() {
        let error = false;
        if (name.length === 0) {
            error = true;
            handleError('Name', 'Name is Required');
        }
        if (companyName.length === 0) {
            error = true;
            handleError('companyName', 'Company Name is Required');
        }
        if (password.length === 0) {
            error = true;
            handleError('password', 'Password is Required');
        }
        if (rePassword.length === 0) {
            error = true;
            handleError('rePassword', 'Re-Enter Password is Required')
        }
        if (email.length === 0) {
            error = true;
            handleError('email', 'Email Address is Required');
        }
        if (phoneNumber.length === 0) {
            error = true;
            handleError('phoneNumber', 'Phone Number is Required');
        }
        if (establishment.length === 0) {
            error = true;
            handleError('establishment', 'Date of Establishment is Required');
        }
        if (companyPhoneNumber.length === 0) {
            error = true;
            handleError('companyPhoneNumber', 'Company Phone Number is Required');
        }
        if (numberOfEmployees.length === 0) {
            error = true;
            handleError('numberOfEmployees', 'Number Of Employees is Required');
        }
        if (location.length === 0) {
            error = true;
            handleError('location', 'Location is Required');
        }
        if (timeZone.length === 0) {
            error = true;
            handleError('timeZone', 'TimeZone is Required');
        }
        if (languages.length === 0) {
            error = true;
            handleError('languages', 'Languages is Required');
        }
        if (hourlyRate.length === 0) {
            error = true;
            handleError('hourlyRate', 'Hourly Rate is Required');
        }
        if (servicesOffered.length === 0) {
            error = true;
            handleError('servicesOffered', 'Services Offered is Required');
        }
        if (technologyOffered.length === 0) {
            error = true;
            handleError('technologyOffered', 'Technology Offered is Required');
        }
        if (description.length === 0) {
            error = true;
            handleError('description', 'Description is Required');
        } if (logo === undefined || logo.length === 0) {
            error = true;
            handleError('logo', 'Logo is Required');
        }
        if (portfolio === undefined || portfolio.length === 0) {
            error = true;
            handleError('portfolio', 'Portfolio is Required');
        }
        if (websiteURL.length === 0) {
            error = true;
            handleError('websiteURL', 'WebsiteURL is Required');
        }
        if (socialMediaPresence.length === 0) {
            error = true;
            handleError('socialMediaPresence', 'social Media Presence is Required');
        }
        if (yearlyRevenue.length === 0) {
            error = true;
            handleError('yearlyRevenue', 'Yearly Revenue is Required');
        }
        if (industryBasedRevenue.length === 0) {
            error = true;
            handleError('industryBasedRevenue', 'Field is Required');
        }
        if (clientBasedRevenue.length === 0) {
            error = true;
            handleError('clientBasedRevenue', 'Field is Required');
        }
        if (numberOfOffices.length === 0) {
            error = true;
            handleError("numberOfOffices", 'Number OF Offices is Required')
        }
        return error;
    }

    console.log("ERROR", languages)
    console.log("industry Baseed", servicesOffered)
    console.log("selected time zone", selectedTimezone)

    const handleSubmit = async (event) => {
        event.preventDefault();
        const error = validate()
        if (error === false) {
            try {
                const selectedLanguagesString = languages.map((language) => language.value).join(', ');
                const socialMediaPresences = socialMediaPresence.map((item) => item.value).join(', ');
                // const yearlyRevenues = yearlyRevenue.map((item) => item.value).join(', ');
                // const industryBasedRevenues = industryBasedRevenue.map((item) => item.value).join(', ');
                // const clientBasedRevenues = clientBasedRevenue.map((item) => item.value).join(', ');
                // const servicesOffereds = servicesOffered.map((item) => item.value).join(', ');
                // const technologyOffereds = technologyOffered.map((item) => item.value).join(', ');

                const formData = new FormData();
                formData.append("Name", name);
                formData.append("CompanyName", companyName)
                formData.append("Password", password);
                formData.append("Email", email);
                formData.append("Phone", phoneNumber);
                formData.append("Establishment", establishment);
                formData.append("CompanyPhoneNumber", companyPhoneNumber);
                formData.append("NumberOFEmployees", numberOfEmployees);
                formData.append("Location", location);
                formData.append("OfficeLoations", officeLocations);
                formData.append("TimeZone", timeZone);
                formData.append("SelectedTimeZone", JSON.stringify(selectedTimezone));
                formData.append("Languages", selectedLanguagesString);
                formData.append("HourlyRate", hourlyRate);
                formData.append("ServiceOffered", servicesOffered.value);
                formData.append("TechnologyOffered", technologyOffered.value);
                formData.append("Description", description);
                formData.append("Logo", logo);
                formData.append("Portfolio", portfolio);
                formData.append("WebsiteURL", websiteURL);
                formData.append("SocialMediaPresence", socialMediaPresences);
                formData.append("YearlyRevenue", yearlyRevenue.value);
                formData.append("IndustryBaseRevenue", industryBasedRevenue.value);
                formData.append("ClientBaseRevenue", clientBasedRevenue.value);

                const { data } = await axios.post(endPointUrl + "/BecomePartner", formData)
                if (data.data.status) {
                    message.success("Data Submitted Successfully");
                    handleReset();
                    
                }
            } catch (error) {
                console.log("Erro While Submitting Data in Database");
            }
        }
    }


    function getOfficesLocation(number) {
        console.log("number is : ", number)
        var data = []
        for (let i = 0; i < number; i++) {
            console.log("i is : ", i)
            const label = `Location${i + 1}`
            data.push(<Row>
                <Col>
                    <Form.Group>
                        <label>Location of Office {i + 1}</label>
                        <Form.Control
                            name="locationOFFice"
                            placeholder="Location of Office"
                            type="text"
                            onChange={(event) => setOfficeLocations({ ...officeLocations, [label]: event.target.value })}
                        >
                        </Form.Control>
                    </Form.Group>
                </Col>
            </Row>)
        }
        return data;
    }

    useEffect(() => {
        LanguageMAster();
    }, [])

    return (
        <div>
        <div >
            <Container fluid>
                <div className=" container-fluid d-flex justify-content-between  ">
                    <h6 className="heading-6">
                        Partner With Us
                    </h6>
                </div>

                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col md="12">
                            <Card className='card-user' style={{ margin: "2% auto", padding: "20px", border: "1px solid #888" }}>

                                <Card.Header style={{ backgroundColor: '#07b274' }}>
                                    <Card.Title as="h4">Fill Details</Card.Title>
                                    <hr></hr>
                                </Card.Header>
                            </Card>

                            <Card.Body>
                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Name</label>
                                            <Form.Control
                                                name="Name"
                                                placeholder="Name"
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                onFocus={() => setError({ ...error, Name: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.Name}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Company Name</label>
                                            <Form.Control
                                                name="CompanyName"
                                                placeholder="Company Name"
                                                type="text"
                                                value={companyName}
                                                onChange={(e) => setCompanyName(e.target.value)}
                                                onFocus={() => setError({ ...error, companyName: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.companyName}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Password</label>
                                            <Form.Control
                                                name="password"
                                                placeholder="Password"
                                                type="text"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                onFocus={() => setError({ ...error, password: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.password}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Re-Enter Password</label>
                                            <Form.Control
                                                name="repassword"
                                                placeholder="Re-Enter password"
                                                type="text"
                                                value={rePassword}
                                                onChange={(e) => {
                                                    if (password != e.target.value) {
                                                        setError({ ...error, rePassword: "Password Not Match" })
                                                        setRePassword(e.target.value)
                                                    }
                                                    else {
                                                        setRePassword(e.target.value)
                                                        setError({ ...error, rePassword: "" })
                                                    }
                                                }}
                                                onFocus={() => setError({ ...error, rePassword: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.rePassword}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>


                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Email Address</label>
                                            <Form.Control
                                                name="email"
                                                placeholder="Email Address"
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                onFocus={() => setError({ ...error, email: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.email}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Phone Number</label>
                                            <Form.Control
                                                name="phoneNumber"
                                                placeholder="Phone Number"
                                                type="text"
                                                value={phoneNumber}
                                                onChange={(e) => setPhoneNumber(e.target.value)}
                                                onFocus={() => setError({ ...error, phoneNumber: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.phoneNumber}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>


                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Date of Establishment</label>
                                            <Form.Control
                                                name="establishment"
                                                placeholder="Date of Establishment"
                                                type="date"
                                                value={establishment}
                                                onChange={(e) => setEstablishment(e.target.value)}
                                                onFocus={() => setError({ ...error, establishment: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.establishment}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Company Phone Number</label>
                                            <Form.Control
                                                name="CompanyPhone"
                                                placeholder="Company Phone Number"
                                                type="text"
                                                value={companyPhoneNumber}
                                                onChange={(e) => setCompanyPhoneNumber(e.target.value)}
                                                onFocus={() => setError({ ...error, companyPhoneNumber: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.companyPhoneNumber}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Number Of Employees</label>
                                            <Form.Control
                                                name="numberofEmployees"
                                                placeholder="Number Of Employees"
                                                type="text"
                                                value={numberOfEmployees}
                                                onChange={(e) => setNumberOfEmployees(e.target.value)}
                                                onFocus={() => setError({ ...error, numberOfEmployees: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.numberOfEmployees}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Location</label>
                                            <Form.Control
                                                name="Location"
                                                placeholder="Location"
                                                type="text"
                                                value={location}
                                                onChange={(e) => setLocation(e.target.value)}
                                                onFocus={() => setError({ ...error, location: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.location}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>


                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Number of Offices</label>
                                            <Selectant
                                                name="noofoffices"
                                                placeholder="Number Of Offices"
                                                options={[{ value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" },]}
                                                value={numberOfOffices}
                                                onChange={setNumberOfOffices}
                                                onFocus={() => setError({ ...error, numberOfOffices: "" })}
                                            />
                                            <small style={{ color: "#ec1c24" }}>{error.numberOfOffices}</small>
                                        </Form.Group>
                                    </Col>


                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Website URL</label>
                                            <Form.Control
                                                name="websiteURL"
                                                placeholder="Website URL"
                                                type="text"
                                                value={websiteURL}
                                                onChange={(e) => setWebsiteURL(e.target.value)}
                                                onFocus={() => setError({ ...error, websiteURL: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.websiteURL}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                {numberOfOffices.value > 0 ? getOfficesLocation(numberOfOffices.value) : <></>}


                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Time Zone</label>
                                            <TimezoneSelect
                                                value={selectedTimezone}
                                                onChange={(val) => {
                                                    setTimeZone(val.label);
                                                    setSelectedTimezone(val);
                                                }}
                                                onFocus={() => { setError({ ...error, timeZone: "" }) }}
                                            />
                                            <small style={{ color: "#ec1c24" }}>{error.timeZone}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Language</label>
                                            <Selectant
                                                name="Language"
                                                options={languageMAster}
                                                isMulti
                                                onChange={handleLanguageSelect}
                                                onFocus={() => setError({ ...error, languages: "" })}
                                                value={languages}
                                            />
                                            <small style={{ color: "#ec1c24" }}>{error.languages}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>


                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Hourly Rate</label>
                                            <Form.Control
                                                name="HourlyRate"
                                                placeholder="Hourly Rate"
                                                type="text"
                                                value={hourlyRate}
                                                onChange={(e) => setHourlyRate(e.target.value)}
                                                onFocus={() => setError({ ...error, hourlyRate: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.hourlyRate}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Services Offered</label>
                                            <Selectant
                                                name="servicesOffered"
                                                placeholder="Services Offered"
                                                options={[{ value: "Software Development", label: "Software Development" }, { value: "Mobile App Development", label: "Mobile App Development" }, { value: "Web Design", label: "Web Design" }, { value: "Web Development", label: "Web Development" }, { value: "AI Development", label: "AI Development" }, { value: "Cloud Consulting", label: "Cloud Consulting" }, { value: "SI, IT Managed Services", label: "SI, IT Managed Services" }, { value: "IT Strategy Consulting", label: "IT Strategy Consulting" }]}
                                                value={servicesOffered}
                                                onChange={setServicesOffered}
                                                onFocus={() => setError({ ...error, servicesOffered: "" })}
                                            />
                                            <small style={{ color: "#ec1c24" }}>{error.servicesOffered}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>


                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Technology Offered</label>
                                            <Selectant
                                                name="TechnologyOffered"
                                                value={technologyOffered}
                                                options={[{ value: "Dotnet", label: "Dotnet" }, { value: "PHP", label: "PHP" }, { value: "Mobile app development", label: "Mobile app development" }, { value: "IOS", label: "IOS" }, { value: "Android ", label: "Android " },]}
                                                onChange={setTechnologyOffered}
                                                onFocus={() => setError({ ...error, technologyOffered: "" })}
                                            ></Selectant>
                                            <small style={{ color: "#ec1c24" }}>{error.technologyOffered}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Description</label>
                                            <Form.Control
                                                name="description"
                                                placeholder="Description"
                                                type="text"
                                                value={description}
                                                onChange={(e) => setDescription(e.target.value)}
                                                onFocus={() => setError({ ...error, description: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.description}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>


                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Upload Logo</label>
                                            <Form.Control
                                                name="logo"
                                                type="file"
                                                onChange={(e) => setLogo(e.target.files[0])}
                                                onFocus={() => setError({ ...error, logo: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.logo}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Upload PortFolio</label>
                                            <Form.Control
                                                name="PortFolio"
                                                type="file"
                                                onChange={(e) => setPortfolio(e.target.files[0])}
                                                onFocus={() => setError({ ...error, portfolio: "" })}
                                            ></Form.Control>
                                            <small style={{ color: "#ec1c24" }}>{error.portfolio}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>


                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Social Media Presence</label>
                                            <Selectant
                                                name="socialMediaPresence"
                                                options={[{ value: "Facebook", label: "Facebook" }, { value: "Instagram", label: "Instagram" }, { value: "Twitter", label: "Twitter" }, { value: "Linkdlen", label: "Linkdlen" }]}
                                                isMulti
                                                value={socialMediaPresence}
                                                onChange={setSocailMediaPresence}
                                                onFocus={() => setError({ ...error, socialMediaPresence: "" })}
                                            />
                                            <small style={{ color: "#ec1c24" }}>{error.socialMediaPresence}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Yearly Revenue</label>
                                            <Selectant
                                                name="yearlyRevenue"
                                                options={[{ value: "Less than $1L/annum", label: "Less than $1L/annum" }, { value: "$1L To $5L/annum", label: "$1L To $5L/annum" }, { value: "$5L To $10L/annum", label: "$5L To $10L/annum" }]}
                                                value={yearlyRevenue}
                                                onChange={setYearlyRevenue}
                                                onFocus={() => setError({ ...error, yearlyRevenue: "" })}
                                            />
                                            <small style={{ color: "#ec1c24" }}>{error.yearlyRevenue}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>


                                <Row>
                                    <Col className="pr-1" md="6">
                                        <Form.Group>
                                            <label>Industry served based on Revenue</label>
                                            <Selectant
                                                name="IndustryservedbasedonRevenue"
                                                options={[{ value: "Automotive", label: "Automotive" }, { value: "Business services", label: "Business services" }, { value: "Dental", label: "Dental" }, { value: "Education", label: "Education" }, { value: "Financial services", label: "Financial services" }, { value: "Legal", label: "Legal" }, { value: "Medical", label: "Medical" }, { value: "Non-profit", label: "Non-profit" }, { value: "Real estate", label: "Real estate" }, { value: "ECommerce", label: "ECommerce" }]}
                                                value={industryBasedRevenue}
                                                onChange={setIndustryBasedRevenue}
                                                onFocus={() => setError({ ...error, industryBasedRevenue: "" })}
                                            />
                                            <small style={{ color: "#ec1c24" }}>{error.industryBasedRevenue}</small>
                                        </Form.Group>
                                    </Col>
                                    <Col className="pl-1" md="6">
                                        <Form.Group>
                                            <label>Client distribution Based on Revenue</label>
                                            <Selectant
                                                name="clientBasedRevenue"
                                                options={[{ value: "Small Business/Scale industry", label: "Small Business/Scale industry" }, { value: "Midsize Business/industry", label: "Midsize Business/industry" }, { value: "Enterprise level Business/industry", label: "Enterprise level Business/industry" }]}
                                                value={clientBasedRevenue}
                                                onChange={setClientBasedRevenue}
                                                onFocus={() => setError({ ...error, clientBasedRevenue: "" })}
                                            />
                                            <small style={{ color: "#ec1c24" }}>{error.clientBasedRevenue}</small>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <div style={{ display: 'flex', justifyContent: 'center' }}>
                                    <button
                                        className="btn mb-1 btn-lg mr-3"
                                        type="submit"
                                        variant="info"
                                        style={{ backgroundColor: "#07b274", margin: "20px 0px 0px 20px", cursor: "pointer" }}
                                    >
                                        Submit
                                    </button>
                                </div>
                            </Card.Body>
                        </Col>
                    </Row>
                </Form>
            </Container>
        </div>
        </div>
    )
}

export default PartnerWithUs;