import { ListGroup, Button } from 'react-bootstrap';
import { FaBell, FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';

import {
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
  useDeleteNotificationMutation,
} from '../slices/notificationApiSlice';

import Loader from '../components/Loader';
import Message from '../components/Message';

const NotificationScreen = () => {
  const {
    data: notifications = [],
    isLoading,
    error,
  } = useGetNotificationsQuery();

  const [markNotificationRead] =
    useMarkNotificationReadMutation();

  const [deleteNotification] =
    useDeleteNotificationMutation();

  const readHandler = async (id) => {
    try {
      await markNotificationRead(id).unwrap();
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to mark as read');
    }
  };

  const deleteHandler = async (id) => {
    try {
      await deleteNotification(id).unwrap();
      toast.success('Notification deleted');
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to delete notification');
    }
  };

  return (
    <>
      <h1>
        <FaBell /> Notifications
      </h1>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">
          {error?.data?.message || error.error}
        </Message>
      ) : notifications.length === 0 ? (
        <Message>No notifications</Message>
      ) : (
        <ListGroup>
          {notifications.map((notification) => (
            <ListGroup.Item
              key={notification._id}
              className={
                notification.read
                  ? ''
                  : 'fw-bold'
              }
            >
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <FaBell className="me-2" />

                  {notification.message}

                  <br />

                  <small className="text-muted">
                    {new Date(
                      notification.createdAt
                    ).toLocaleString()}
                  </small>
                </div>

                <div>
                  {!notification.read && (
                    <Button
                      variant="success"
                      size="sm"
                      className="me-2"
                      onClick={() =>
                        readHandler(notification._id)
                      }
                    >
                      Mark Read
                    </Button>
                  )}

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() =>
                      deleteHandler(notification._id)
                    }
                  >
                    <FaTrash />
                  </Button>
                </div>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </>
  );
};

export default NotificationScreen;