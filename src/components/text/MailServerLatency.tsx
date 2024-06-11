import axios from "axios";
import { useEffect, useState } from "react";

export default function Latency() {
    const [latency, setLatency] = useState(-1);

    useEffect(() => {
        const interval = setInterval(() => {
            axios
                .get("/api/mailserverping")
                .then((response) => {
                    // handle success
                    const data = response.data;
                    setLatency(data.latency);
                })
                .catch((error) => {
                    // handle error
                    setLatency(-1);
                    console.log(error);
                });
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    return <>{latency}</>;
}
