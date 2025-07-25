import { useState, useEffect } from "react";
import Card from "./shared/Card";
import Button from "./shared/Button";
import RatingSelect from "./RatingSelect";
import { useContext } from "react";
import FeedbackContext from "../contexts/FeedbackContext";

function FeedbackForm() {
    const [ text, setText ] = useState("");
    const [ rating, setRating ] = useState();
    const [ btnDisable, setBtnDisable ] = useState(true);
    const [ message, setMessage ] = useState("");
    
    const { addFeedback, feedbackEdit, updateFeedback } = useContext(FeedbackContext);

    useEffect(() => {
        if (feedbackEdit.edit === true) {
            setBtnDisable(false)
            setText(feedbackEdit.item.text)
            setRating(feedbackEdit.item.rating)
        }
    }, [feedbackEdit])

    const handleTextChange = (e) => {
        setText(e.target.value)

        if (text === '' ) {
            setBtnDisable(true)
            setMessage(null)
        } else if (text !== '' & text.trim().length <= 10) {
            setMessage('Text must be at least 10 characters')
        } else {
            setBtnDisable(false)
            setMessage(null)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (text.trim().length >= 10) {
            const newFeedback = {
                text,
                rating
            }

            if (feedbackEdit.edit === true) {
                updateFeedback(feedbackEdit.item.id, newFeedback)
            } else {
                addFeedback(newFeedback)
            }
            
            setText("");
            setBtnDisable(true);
        }
    }

    return (
        <Card>
            <form onSubmit={handleSubmit}>
                <h2>How would you rate your services with us?</h2>
                <RatingSelect select={(rating) => setRating(rating)}/>
                <div className="input-group">
                    <input type="text" onChange={handleTextChange} placeholder="Write a review" value={text}/>
                    <Button type="submit" isDisabled={btnDisable}>Send</Button>
                </div>
                <p className="message">{message}</p>
            </form>
        </Card>
    )
}

export default FeedbackForm;