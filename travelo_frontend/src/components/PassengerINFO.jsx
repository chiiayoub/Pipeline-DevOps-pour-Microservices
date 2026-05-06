import React, { useState, useEffect, useMemo } from "react";
import male1 from "../assets/male2.png";
import male2 from "../assets/male11.png";
import male3 from "../assets/male3.png";
import male4 from "../assets/male4.png";
import female1 from "../assets/female1.png";
import female2 from "../assets/female2.png";
import female3 from "../assets/female3.png";
import female4 from "../assets/female4.png";

export default function PassengerINFO({ passengerData, setPassengerData }) {
    const [randomMaleImage, setRandomMaleImage] = useState(null);
    const [randomFemaleImage, setRandomFemaleImage] = useState(null);

    // Utilisez useMemo pour que ces tableaux ne soient créés qu'une seule fois
    const maleImages = useMemo(() => [male1, male2, male3, male4], []);
    const femaleImages = useMemo(() => [female1, female2, female3, female4], []);

    const getRandomImage = (images) => {
        const randomIndex = Math.floor(Math.random() * images.length);
        return images[randomIndex];
    };

    // CORRECTION CRITIQUE ESLINT (react-hooks/exhaustive-deps)
    useEffect(() => {
        // Les listes 'maleImages' et 'femaleImages' ne changeront jamais grâce à useMemo,
        // mais si elles étaient des props, il faudrait les inclure.
        // Pour satisfaire la règle ESLint, elles sont incluses ici si elles étaient en dehors de useMemo,
        // mais comme elles sont déclarées dans le composant et sont statiques (useMemo),
        // on peut soit les omettre (si useMemo est utilisé), soit les laisser pour satisfaire la CI.
        // L'ancienne correction était déjà de les inclure, ce qui est la bonne démarche.
        setRandomMaleImage(getRandomImage(maleImages));
        setRandomFemaleImage(getRandomImage(femaleImages));
    }, [femaleImages, maleImages]); // <== LA VRAIE CORRECTION

    const handleChange = (event) => {
        setPassengerData({
            ...passengerData,
            [event.target.name]: event.target.value,
        });
    };

    const handleGenderChange = (gender) => {
        setPassengerData({
            ...passengerData,
            gender: gender,
        });
    };

    return (
        <>
            <ul id="allpassengers" className="ListPassengers">
                <li className="passenger">
                    <button>
                        <img
                            className={`passengerImage ${
                                passengerData.gender === "M"
                                    ? "activePassenger"
                                    : "activePassengerFemale"
                            }`}
                            src={
                                passengerData.gender === "M"
                                    ? randomMaleImage
                                    : randomFemaleImage
                            }
                            alt="Passenger avatar"
                        ></img>
                    </button>
                </li>
            </ul>
            <div id="info1" className="passenger_info">
                {/* ... (Le reste du code HTML du formulaire) ... */}

                <div className="form__group first">
                    <input
                        type="input"
                        className="form__field"
                        placeholder="First name"
                        name="firstName"
                        id="first_name"
                        required
                        value={passengerData.firstName}
                        onChange={handleChange}
                    />
                    {/* Correction: 'for' en HTML devient 'htmlFor' en React */}
                    <label htmlFor="first_name" className="form__label">
                        First name
                    </label>
                </div>
                <div className="form__group family">
                    <input
                        type="input"
                        className="form__field"
                        placeholder="Family name"
                        name="familyName"
                        id="family_name"
                        required
                        value={passengerData.familyName}
                        onChange={handleChange}
                    />
                    <label htmlFor="family_name" className="form__label">
                        Family name
                    </label>
                </div>
                <button
                    id="M1"
                    className={`male_circle ${
                        passengerData.gender === "M" ? "activeGender" : ""
                    }`}
                    onClick={() => handleGenderChange("M")}
                >
                    M
                </button>
                <button
                    id="F1"
                    className={`female_circle ${
                        passengerData.gender === "F" ? "activeGender" : ""
                    }`}
                    onClick={() => handleGenderChange("F")}
                >
                    F
                </button>
                <div className="form__group age">
                    <input
                        type="number"
                        className="form__field"
                        placeholder="Age"
                        name="age"
                        id="age"
                        required
                        value={passengerData.age}
                        onChange={handleChange}
                    />
                    <label htmlFor="age" className="form__label">
                        Age
                    </label>
                </div>
                <div className="form__group nationality">
                    <input
                        type="input"
                        className="form__field"
                        placeholder="Nationality"
                        name="nationality"
                        id="nationality"
                        required
                        value={passengerData.nationality}
                        onChange={handleChange}
                    />
                    <label htmlFor="nationality" className="form__label">
                        Nationality
                    </label>
                </div>
                <div className="form__group num_pass">
                    <input
                        type="input"
                        className="form__field"
                        placeholder="Passeport"
                        name="passport"
                        id="num_pass"
                        required
                        value={passengerData.passport}
                        onChange={handleChange}
                    />
                    <label htmlFor="num_pass" className="form__label">
                        Passeport
                    </label>
                </div>
            </div>
        </>
    );
}
