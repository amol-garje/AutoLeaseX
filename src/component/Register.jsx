import React, { useState } from "react";
import axios from "axios";
function Register() {

    // this is for form state management , In Single Object we are managing all fields state 
    const [form, setForm] = useState({
        userName: "",
        password: "",
        email: "",
        mobileNumber: "",
        address: "",
        gender: "",
        aboutMe: "",
    });

    // this is for error state management 
    const [errors, setErrors] = useState({});

    // this is for the password management 
    const [showPassword, setShowPassword] = useState(false);



    // const [imagePreview, setImagePreview] = useState(null);


    // This Function is Used For the Validation of the Form Fields 
    const validate = () => {
        const errs = {};
        if (!form.userName.trim()) errs.userName = "Username is required";
        if (!form.password) errs.password = "Password is required";
        else if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
        if (!form.email) errs.email = "Email is required";   // In regix w for word amd d for digit [/]{start,end}  also we can use (\.) basic syntak is :--   /^ here you pattern $/
        else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(form.email)) errs.email = "Enter a valid email";
        if (!form.mobileNumber) errs.mobileNumber = "Mobile number is required";
        else if (!/^\d{10}$/.test(form.mobileNumber)) errs.mobileNumber = "Mobile must be 10 digits";
        if (!form.address.trim()) errs.address = "Address is required";
        if (!form.gender) errs.gender = "Select gender";
        return errs;
    };


    // to define the size of that pattern Something fix that time we use {2,4}

    // this is for the handle the input change event , here we firstly take the name and value from the event and 
    // then we set the from state using the setForm function this function is taking the previous state Object and 
    // then we are updating the particular field , firstly we copy all the previous state using the spread operator
    // and then we are updateing the particular field using the name attribute of the input field so this way we can manage all the Fields


    const handleChange = (e) => {
        const { name, value } = e.target;   // here we are destructuring the name and value from the event target

        console.log("your Name And Value Are Here " + name + "  " + value);

        setForm((s) => ({ ...s, [name]: value })); // retrive the previous event value and then update only new event value , ...name this feature is called the spread operators
    };



    const handleSubmit = (e) => {
        e.preventDefault();    // this is a Inbuild Method which is Used for the Removing Default Functonality for that perticuler Event 
        const errs = validate(); // here return type id a Object 
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;  // if this condition is true then it will return from where it is called  and it will Not Execute further code 


        // collect final data
        const payload = new FormData();  // FormData is a inbuild class which used for the sending the form data in the form of key value pair 
        payload.append("userName", form.userName);
        payload.append("password", form.password);
        payload.append("email", form.email);
        payload.append("mobileNumber", form.mobileNumber);
        payload.append("address", form.address);
        payload.append("gender", form.gender);
        payload.append("aboutMe", form.aboutMe);
        //if (imageRef.current?.files?.[0]) payload.append("image", imageRef.current.files[0]);

        // console.log(payload.FormData);

        // for(let [key,value] of payload.entries()){  // here entries it is a inuild method which is used for the getting the key and value from the form data 
        //     console.log(key+" : "+value);
        // }

        fetch("http://localhost:8080/first", {
            method: "POST",
            body: payload,
        })
        .then((x) => x.json())
        .then((res) => console.log("Response from backend", res))
        .catch((err) => console.log("Error Occurred", err));

        // TODO: send payload to backend (fetch/axios). For demo we'll log keys.
        console.log("Submitting form:");
        //for (const pair of payload.entries()) console.log(pair[0], pair[1]);
        setForm({
            userName: "",
            password: "",
            email: "",
            mobileNumber: "",
            address: "",
            gender: "",
            aboutMe: "",
        });
        alert("Form submitted (check console). Replace alert with real API call.");
    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-700 via-indigo-800 to-purple-800 bg-gray-50 p-2">
            <form onSubmit={handleSubmit} className="w-full max-w-xl bg-white shadow-lg rounded-2xl p-6 space-y-6" noValidate>
                <h2 className="text-2xl font-semibold text-gray-800">Create account</h2>

                {/* Username */}

                <div>
                    <label className="block text-sm font-medium text-gray-700">Username</label>
                    <input name="userName" value={form.userName} onChange={handleChange}
                        className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors.userName ? "border-red-400" : "border-gray-300"}`}
                        placeholder="Enter username" />
                    {errors.userName && <p className="text-xs text-red-600 mt-1">{errors.userName}</p>}
                </div>


                {/* Password */}

                <div>
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <div className="mt-1 relative">
                        <input name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange}
                            className={`block w-full rounded-md border px-3 py-2 pr-20 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors.password ? "border-red-400" : "border-gray-300"}`} placeholder="Enter password" />
                        <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-sm px-2 py-1 bg-gray-100 rounded">{showPassword ? "Hide" : "Show"}</button>
                    </div>
                    {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
                    {/* jrr etha khi pn value aali jrr yaa password madhe trr true hot etha nhi tr false*/}
                </div>




                {/* Email & Mobile in grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* <div> */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors.email ? "border-red-400" : "border-gray-300"
                                }`}
                            placeholder="you@example.com"
                        />
                        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
                        <input
                            name="mobileNumber"
                            value={form.mobileNumber}
                            onChange={(e) => {
                                // allow digits only
                                const val = e.target.value.replace(/[^0-9]/g, "");
                                if (val.length <= 10) setForm((s) => ({ ...s, mobileNumber: val }));
                            }}
                            inputMode="numeric"
                            className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors.mobileNumber ? "border-red-400" : "border-gray-300"
                                }`}
                            placeholder="10 digits"
                        />
                        {errors.mobileNumber && <p className="text-xs text-red-600 mt-1">{errors.mobileNumber}</p>}
                    </div>


                </div>



                {/* Address */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Address</label>
                    <input
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors.address ? "border-red-400" : "border-gray-300"
                            }`}
                        placeholder="Street, City, State, PIN"
                    />
                    {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
                </div>


                {/* Gender */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                    <div className="flex items-center gap-4">
                        {[
                            { value: "male", label: "Male" },
                            { value: "female", label: "Female" },
                            { value: "other", label: "Other" },
                        ].map((g) => (
                            <label key={g.value} className="inline-flex items-center gap-2">
                                <input
                                    type="radio"
                                    name="gender"
                                    value={g.value}
                                    checked={form.gender === g.value} // form value And currunt Value is same that time
                                    onChange={handleChange}
                                    className="h-4 w-4"
                                />
                                <span className="text-sm text-gray-700">{g.label}</span>
                            </label>
                        ))}
                    </div>
                    {errors.gender && <p className="text-xs text-red-600 mt-1">{errors.gender}</p>}
                </div>



                {/* About Me */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">About me</label>
                    <textarea
                        name="aboutMe"
                        value={form.aboutMe}
                        onChange={handleChange}
                        rows={4}
                        className="mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 border-gray-300"
                        placeholder="Tell something about yourself (optional)"
                    />
                </div>


                {/* Image upload */}
                {/* <div>
                        <label className="block text-sm font-medium text-gray-700">Profile image</label>
                        <div className="mt-1 flex items-center gap-4">
                            <div className="flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 overflow-hidden">
                                {imagePreview ? (
                                    // eslint-disable-next-line jsx-a11y/img-redundant-alt
                                    <img src={imagePreview} alt="Profile preview" className="object-cover w-full h-full" />
                                ) : (
                                    <span className="text-xs text-gray-500">No image</span>
                                )}
                            </div>
                            <div>
                                <input ref={imageRef} type="file" accept="image/*" onChange={handleImage} />
                                <p className="text-xs text-gray-400 mt-1">PNG, JPG or GIF. Max 2MB.</p>
                            </div>
                        </div>
                    </div> */}


                {/* Actions */}
                <div className="flex items-center justify-between gap-4">
                    <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    >
                        Register
                    </button>


                    <button
                        type="button"
                        onClick={() => {
                            setForm({ userName: "", password: "", email: "", mobileNumber: "", address: "", gender: "", aboutMe: "" });
                            setErrors({});
                            // setImagePreview(null);
                            // if (imageRef.current) imageRef.current.value = null;
                        }}
                        className="px-4 py-2 rounded-lg border  bg-indigo-600 text-white font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    >
                        Reset
                    </button>
                </div>


            </form>
        </div>


    );




}

export default Register;


/** 
 *   In this Field Here For Registration we Required Multipal Fields And This All Fields Are
 *   1) userName
 *   2) password
 *   3) email
 *   4) mobile Number
 *   5) Address
 *   6) Gender
 *   7) aboutMe
 *   8) Image
 * 
 */