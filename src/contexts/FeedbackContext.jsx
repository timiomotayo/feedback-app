import { createContext, useState, useEffect } from "react";
// import { v4 as uuidv4 } from "uuid";
// import FeedbackData from "../data/FeedbackData";

const FeedbackContext = createContext();

export function FeedbackProvider ({children}) {
    const [isLoading, setIsLoading] = useState(true);
    const [ feedback, setFeedback ] = useState([]);
    const [ feedbackEdit, setFeedbackEdit ] = useState({
        item: {},
        edit: false
    });

    useEffect(() => {
        const feedbackData = async () => {
            const feedback = await fetchFeedback();
            setFeedback(feedback);
        }
        feedbackData();
        setTimeout(() => {
            setIsLoading(false)
        }, 3000)
    }, [])

    const fetchFeedback = async () => {
        const response = await fetch(`/feedback?_sort=id&_order=desc`) 
        const data = await response.json();
        return data
    }


    const deleteFeedback = async function (id) {
        if (window.confirm('Are you sure you want to delete this feedback?')) {
            await fetch(`/feedback/${id}`, { method: 'DELETE'});
        setFeedback(feedback.filter((item) => item.id !== id));
        }
    }

    const addFeedback = async function (newFeedback)  {
        // newFeedback.id = uuidv4()       //Since there is now a mock backend, that will add an idea as an item gets created

        const response = await fetch(`/feedback/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newFeedback)
        })

        const data = await response.json()

        setFeedback([data, ...feedback])
    }

    const editFeedback = function (item) {
        setFeedbackEdit({
            item,
            edit: true
        })
    }

    const updateFeedback = async function (id, updatedItem) {
        const response = await fetch(`/feedback/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedItem)
        })

        const data = await response.json()

        // setFeedback(feedback.map((item) => (item.id === id) ? {...item, ...data} : item))
        
        // NOTE: no need to spread data and item
        setFeedback(feedback.map((item) => (item.id === id ? data : item)))

        // FIX: this fixes being able to add a feedback after editing
        // credit to Jose https://www.udemy.com/course/react-front-to-back-2022/learn/lecture/29768200#questions/16462688
        setFeedbackEdit({
        item: {},
        edit: false,
        })
    }

    return <FeedbackContext.Provider value={{ feedback, feedbackEdit, isLoading, addFeedback, deleteFeedback, editFeedback, updateFeedback }}>
        {children}
    </FeedbackContext.Provider>
}

export default FeedbackContext;
