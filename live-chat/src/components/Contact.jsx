
import { useState, useEffect } from 'react';
import axios from 'axios';
import './Contact.css';

const Contact = () => {

  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {

    const fetchUser = async () => {

      try {
        const token = localStorage.getItem('token');

        const response = await axios.get(
          "http://localhost:5000/api/users/all-users",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUsers(response.data.users || response.data);

      } catch (error) {

        console.log("server error:", error);

      }

    };

    fetchUser();

  }, []);


  const handleSearch = () => {

    const result = users.filter((user) =>
      user.name.toLowerCase().includes(searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(searchText.toLowerCase())
    );

    setSearchResults(result);

  };


  return (
    <div className="contact-container">

      <h2 className="contactname">My Contacts</h2>

      <input
        type="text"
        className="search_name"
        placeholder="Search Contact"
      />

      <h3 className="my_contact">My Contact List</h3>

      {users.map((user) => (

        <div className="contact-card" key={user._id}>
          <div className="userdetail">
            <h4 className="cname">{user.name}</h4>
            <p className="cmail">{user.email}</p>
          </div>

          <button className="chat-btn">Chat</button>
        </div>

      ))}


      <div className="find_people">

        <h3>Find New People</h3>

        <div className="search-box1">

          <input
            type="text"
            placeholder="Search by username or email"
            className="search_people"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>

        </div>

        {searchResults.map((user) => (

          <div className="contact-card" key={user._id}>
            <div className="userdetail">
              <h4 className="cname">{user.name}</h4>
              <p className="cmail">{user.email}</p>
            </div>

            <button className="chat-btn">Chat</button>
          </div>

        ))}

      </div>

    </div>
  );
};

export default Contact;
