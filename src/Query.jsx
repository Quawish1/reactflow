import React, { useCallback, useEffect, useRef, useState } from 'react'
import { OctagonPause, Send } from 'lucide-react';

export default function Query() {

    const [query, setQuery] = useState('');
    const [response, setResponse] = useState('');
    const [isStreaming, setIsStreaming] = useState(false);


    const stopFlag = useRef(false);

    const fetchAnswer = async () => {
        if (!query || query.trim() === "") {
            return "Sorry, I don't know the answer.";
        }
        const res = await fetch(
            `http://localhost:4000/qa?question=${query.toLowerCase()}`
        );

        const data = await res.json();

        if (data.length > 0) {
            return data[0].answer
        } else {

        }

        return "Sorry, I don't know the answer.";
    };

    const startStream = async () => {
        const answer = await fetchAnswer()

        const words = answer.split(" ");

        setIsStreaming(true);
        stopFlag.current = false;
        setResponse("");

        for (let i = 0; i < words.length; i++) {

            if (stopFlag.current) {
                setIsStreaming(false);
                return;
            }

            setResponse(prev => prev + words[i] + " ");
            await new Promise(resolve => setTimeout(resolve, 150));
        }
        setIsStreaming(false);
    };


    const stopStream = useCallback(() => {
        stopFlag.current = true;
        setIsStreaming(false);
    }, []);


    return (
        <div className="query-node" style={{ padding: 8, minWidth: 480 }}>


            <div style={{ fontSize: 10, opacity: 0.7 }}>Response</div>
            <div className="response">{response}</div>


            <div style={{ fontWeight: 700, marginTop: 6 }}>Query Node</div>


            <div className='query'>
                <textarea
                className='inp'
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Type your query here..."
                    style={{
                        width: "100%",
                        minHeight: 45,
                        padding: 8,
                        borderRadius: "10px",
                        backgroundColor: "transparent",
                        border: "none",
                        outline: "none",
                        resize: "vertical"
                    }}
                />

                <div className='btn' style={{ display: "flex", gap: 8 }}>
                    {!isStreaming ? (
                        <button className='btn' onClick={startStream} style={{ background: "transparent", border: "none", paddingLeft: "120px" }}>
                            <Send />
                        </button>
                    ) : (
                        <button className='btn' onClick={stopStream} style={{ background: "transparent", border: "none", }}>
                            <OctagonPause />
                        </button>
                    )}
                </div>
            </div>

        </div>
    );
}
