import { motion, AnimatePresence } from "framer-motion";
import FeedbackItem from "./FeedbackItem";
import PropTypes from "prop-types";
import { useContext } from "react";
import FeedbackContext from "../contexts/FeedbackContext";
import Spinner from "./shared/Spinner";

function FeedbackList() {
  const { feedback, isLoading } = useContext(FeedbackContext);

  if (!isLoading && (!feedback || feedback.length === 0)) {
      return (
          <p>No feedback yet!</p>
      )
  }

  return isLoading ? <Spinner /> : (
          <div className="feedback-list">
      <AnimatePresence>
          {feedback.map((feedback) => (
            <motion.div 
            key={feedback.id}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            >
              <FeedbackItem key={feedback.id} item={feedback} />
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  )


    // return (
    //     <div className="feedback-list">
    //         {feedback.map((feedback) => (
    //             <FeedbackItem key={feedback.id} item={feedback} handleDelete={handleDelete} />
    //         ))}
    //     </div>
        
    // )
}

FeedbackList.propTypes = {
    item: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            text: PropTypes.string.isRequired,
            rating: PropTypes.number.isRequired
        })
    )
}

export default FeedbackList;