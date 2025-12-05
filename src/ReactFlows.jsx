import React, { useCallback, useEffect, useState } from 'react'
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    addEdge,
    applyNodeChanges,
    applyEdgeChanges
} from "reactflow";
import "reactflow/dist/style.css";
import QueryNode from './Query'
import ShapeNode from './Shape'
import BottomButton from './BottomButton';


const initialNodes = [
    {
        id: '1',
        position: { x: 550, y: 150 },
        data: { label: 'Start Node' },
        type: 'default',
    },
    {
        id: '2',
        position: { x: 400, y: 300 },
        data: { label: "Query" },
        type: 'queryNode',
    }

]


export default function ReactFlows() {
    const [nodes, setNodes] = useState(initialNodes)
    const [edges, setEdges] = useState([])
    const [theme, setTheme] = useState('dark')


    useEffect(() => {
        document.body.classList.remove('dark', 'light')
        document.body.classList.add(theme)
    }, [theme])



    const onNodesChange = useCallback(changes => setNodes(ns => applyNodeChanges(changes, ns)), [])
    const onEdgesChange = useCallback(changes => setEdges(es => applyEdgeChanges(changes, es)), [])
    const onConnect = useCallback(params => setEdges(es => addEdge(params, es)), [])


    const nodeTypes = {
        queryNode: QueryNode,
    }


    const addQueryNode = useCallback((position = { x: 200, y: 270 }) => {
        const id = String(+new Date())
        setNodes(n => n.concat({
            id, position, type: 'queryNode', data: {
                label: 'Query'
            }
        }))
    }, [])

    const addShapeNode = useCallback((position = { x: 1000, y: 1500 }) => {
        const id = String(Math.random()).slice(2)
        setNodes(n => n.concat({ id, position, type: 'default', data: { label: 'Boxes' } }))
    }, [])



    return (
        <div className="main-body">
            <div style={{ padding: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>React Flow Assignment</h3>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                    <button onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>{theme === "dark" ? "Ligth Mode" : "Dark Mode"}</button>
                    <button onClick={() => addQueryNode({ x: 400, y: 300 })}>Add Query Node</button>
                </div>
            </div>


            <div className="canvas-body">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    // onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    nodeTypes={nodeTypes}
                >
                    <Background gap={16} />
                    <Controls />
                    <MiniMap />
                </ReactFlow>
                <BottomButton onAddShape={() => addShapeNode({ x: 100, y: 220 })} />
            </div>
        </div>
    )
}