import { useEffect, useState } from "react";
import axios from "axios";

export default function Latency() {
    const [latency, setLatency] = useState(-1);

    useEffect(() => {
        const interval = setInterval(() => {
            axios
                .get("/mailserverping")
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
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return <>{latency}</>;
}
