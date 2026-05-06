import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../Flights.css";
import FlightList from "../components/FlightList";
import Seats from "../components/Seats";
import Ticket from "../components/Ticket";
import TraveloFooter from "../components/TraveloFooter.jsx";

const Flights = () => {
    // CORRECTION 1: Retirer l'affectation de useLocation si 'location' n'est pas utilisé directement dans le rendu.
    // L'objet 'location' est utilisé ci-dessous, donc on le garde.
    const location = useLocation();
    const [showSeats, setShowSeats] = useState(false);
    const [selectedFlightId, setSelectedFlightId] = useState(null);
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [showTicket, setShowTicket] = useState(false);
    const [flights, setFlights] = useState([]);
    const [seatData, setSeatData] = useState([]);
    const [passengerData, setPassengerData] = useState(null);

    useEffect(() => {
        const { state } = location;
        if (state) {
            // Destructuration mise à jour pour inclure tous les éléments nécessaires
            const { oneWayFlights, returnFlights, passengerData: statePassengerData, flights: stateFlights } = state;

            // Mise à jour de passengerData
            if (statePassengerData) {
                setPassengerData(statePassengerData);
            } else if (state.passengerData) {
                // Fallback au cas où l'objet principal contient passengerData
                setPassengerData(state.passengerData);
            }

            // Combinaison des vols
            const combinedFlights =
                oneWayFlights || returnFlights
                    ? [...(oneWayFlights || []), ...(returnFlights || [])]
                    : stateFlights;

            setFlights(combinedFlights || []);
        }
    }, [location]); // CORRECTION 2: 'location' est la seule dépendance ici, c'est correct.

    // NOTE: L'avertissement 'passengerData is assigned a value but never used' dans le log
    // était probablement dû à une déstructuration incomplète ou à une confusion de portée.
    // La variable locale 'passengerData' dans le useEffect a été renommée pour éviter
    // la confusion avec l'état 'passengerData'.

    useEffect(() => {
        const fetchSeatData = async (flightId) => {
            try {
                const response = await fetch(
                    `http://backend.exam.local/api/seats/${flightId}`
                );
                if (response.ok) {
                    const data = await response.json();
                    const processedSeatData = processSeatData(data);
                    setSeatData(processedSeatData);
                } else {
                    console.error("Failed to fetch seat data");
                }
            } catch (error) {
                console.error("Error fetching seat data:");
            }
        };

        if (selectedFlightId) fetchSeatData(selectedFlightId);
    }, [selectedFlightId]); // 'selectedFlightId' est la dépendance correcte ici.

    const processSeatData = (data) => {
        return Object.entries(data).map(([key, value]) => ({
            id: key, // The seat ID (e.g., "d1")
            name: key,
            status: value, // Status ("empty" or "taken")
        }));
    };

    const handleBookFlightClick = (flightId) => {
        setShowSeats(true);
        setSelectedFlightId(flightId);
    };

    const handleReserveButtonClick = async () => {
        // CORRECTION 3: Vérifiez que passengerData est disponible avant de faire la requête
        if (!passengerData || !selectedFlightId || !selectedSeat) {
            console.error("Données passager, vol ou siège manquantes pour la réservation.");
            return; // Arrête la fonction si les données sont incomplètes
        }

        // CORRECTION 4: S'assurer que les données du passager sont envoyées correctement
        // Le backend Spring Boot s'attend généralement à un objet passager.
        const reservationPayload = {
            flightId: selectedFlightId,
            seatName: selectedSeat,
            passenger: {
                // Assurez-vous que les clés correspondent aux noms des champs de votre modèle Spring Boot
                firstName: passengerData.firstName,
                familyName: passengerData.familyName,
                gender: passengerData.gender,
                age: passengerData.age,
                passport: passengerData.passport, // Ou 'passportNumber', vérifiez votre API
            },
        };

        try {
            const response = await fetch(
                "http://backend.exam.local/api/reservations/reserve",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(reservationPayload), // Utilisation du payload vérifié
                }
            );

            if (response.ok) {
                console.log("Reservation successful");
                setShowTicket(true); // Show the ticket or confirmation
            } else {
                const errorText = await response.text();
                console.error("Failed to reserve seat. Response:", errorText);
                // Vous pouvez ajouter ici une logique pour afficher un message d'erreur à l'utilisateur
            }
        } catch (error) {
            console.error("Error reserving seat:");
        }
    };

    const handleSeatClick = (seatId) => {
        console.log("Selected Seat:", seatId);
        setSelectedSeat(seatId); // Update the selectedSeat state
    };

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }
    useEffect(() => {
        if (selectedFlightId && showSeats) {
            scrollToTop();
        }
    }, [selectedFlightId, showSeats]); // selectedFlightId et showSeats sont les dépendances correcte

    return (
        <body>
        <Navbar />
        <div className="content">
            <div className="content3">
                {/* ... reste du composant inchangé ... */}
                <FlightList
                    flights={flights}
                    showSeats={showSeats}
                    onBookFlight={handleBookFlightClick}
                    selectedFlightId={selectedFlightId}
                />
                {showSeats && (
                    <>
                        {!showTicket ? (
                            <>
                                <Seats
                                    flightId={selectedFlightId}
                                    onSeatClick={handleSeatClick}
                                    selectedSeat={selectedSeat}
                                    seatData={seatData}
                                />
                                <button
                                    className={`reserveButton ${selectedSeat ? "" : "hidden"}`}
                                    onClick={handleReserveButtonClick}
                                >
                                    Reserve Seat
                                </button>
                                <div className="blue_box">
                                    <p className="Reserve_Your_Seats">Reserve Your Seats</p>
                                    <div className="arrow">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="white_box">
                                    <p className="Reservation">Reservation completed</p>
                                </div>
                                <div className="success-checkmark">
                                    <div className="check-icon">
                                        <span className="icon-line line-tip"></span>
                                        <span className="icon-line line-long"></span>
                                        <div className="icon-circle"></div>
                                        <div className="icon-fix"></div>
                                    </div>
                                </div>
                                <div className="tickets">
                                    <Ticket
                                        flight={flights.find(
                                            (flight) => flight.idFlight === selectedFlightId
                                        )}
                                    />
                                    <div id="ticket2" className="ticket">
                                        <div className="circle1"></div>
                                        <div className="circle2"></div>
                                    </div>
                                    <div id="ticket3" className="ticket">
                                        <div className="circle1"></div>
                                        <div className="circle2"></div>
                                    </div>
                                    <div id="ticket4" className="ticket">
                                        <div className="circle1"></div>
                                        <div className="circle2"></div>
                                    </div>
                                </div>
                            </>
                        )}
                    </>
                )}
            </div>
        </div>
        <TraveloFooter />
        </body>
    );
};
export default Flights;
