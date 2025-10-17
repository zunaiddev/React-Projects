import {useEffect} from "react";
import api from "./API.js";
import {useQuery} from "@tanstack/react-query";

function About() {
    async function getPosts() {
        const response = await api.get("/posts");

        return response.data;
    }

    const {data, isLoading, error} = useQuery({
        queryKey: ['posts'],
        queryFn: getPosts
    });


    useEffect(() => {
        getPosts().then(() => console.log("fetched"));
    }, []);

    if (isLoading) {
        return <h1>Loading....</h1>
    }

    if (error) {
        return <h1>Error!</h1>
    }

    return <center>
        <ul>
            {data.map((post, index) =>
                (<li key={index} style={{marginBottom: '90px'}}>
                    <h1>{post.id}</h1>
                    <h1>{post.title}</h1>
                </li>))}
        </ul>
    </center>
}

export default About;