import { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {

  return (
    <div className="container mt-4">
      <div className="row">
          <div className="col-4">
            <div className="film-card altezza">
            </div>
          </div>
      </div>
    </div>
  )
}

export default Home;