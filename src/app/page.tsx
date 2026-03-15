"use client";

import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import outputs from "../../amplify_outputs.json";
import { TripList } from "./components/TripList";

Amplify.configure(outputs);

export default function Home() {
  return (
    <Authenticator>
      {({ signOut, user }) => (
        <div className="app-container">
          <div className="header">
            <h1>🌍 Travel Journal</h1>
            <div>
              <span style={{ marginRight: 12 }}>{user?.signInDetails?.loginId}</span>
              <button className="btn btn-secondary" onClick={signOut}>
                Sign Out
              </button>
            </div>
          </div>
          <TripList />
        </div>
      )}
    </Authenticator>
  );
}
