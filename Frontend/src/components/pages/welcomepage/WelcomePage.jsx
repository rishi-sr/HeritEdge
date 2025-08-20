import React, {useEffect, useState} from 'react'
import "./welcomepage.scss"
import { useNavigate } from 'react-router-dom';


const WelcoePage = () => {

    const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/'); 
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate]);

  
  const [user, setUser] = useState(null);
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <>
        <div className="welcome">
          

            <div className="content">
              <img src="png/hebg.png" alt="" />
                <div className="wel"></div>
                <h1 className='wave-text'><span>W</span><span>e</span><span>l</span><span>c</span><span>o</span><span>m</span><span>e!!</span></h1>
                <h2 className='wave-text'><span>W</span><span>e</span><span>l</span><span>c</span><span>o</span><span>m</span><span>e!!</span></h2>
                {user ? (
                  <>
                  <h3>{user.fullName}!!</h3>
                  <h4>{user.fullName}!!</h4>
                  </>
                ) : (
                  <h4>User</h4>
                )}

                <p className="para1">To The HeritEdge</p>
                <p className="para2">To The HeritEdge</p>
            </div>
        </div>
    </>
  )
}

export default WelcoePage
