import {
  Navbar,
  Nav,
  Container,
  NavDropdown,
  Badge,
  Button,
} from 'react-bootstrap';
import {
  FaShoppingCart,
  FaUser,
  FaHeart,
  FaMoon,
  FaSun,
  FaBell,
} from 'react-icons/fa';
import { LinkContainer } from 'react-router-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useGetNotificationsQuery } from '../slices/notificationApiSlice';
import { useLogoutMutation } from '../slices/usersApiSlice';
import { logout } from '../slices/authSlice';
import { toggleTheme } from '../slices/themeSlice';

import SearchBox from './SearchBox';
import logo from '../assets/styles/logo.png';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  const { data: notifications = [] } = useGetNotificationsQuery(undefined, {
  skip: !userInfo,
});

const unreadCount = notifications.filter(
  (n) => !n.read
).length;
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const { darkMode } = useSelector((state) => state.theme);

  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header>
      <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
        <Container>

          <LinkContainer to="/">
            <Navbar.Brand>
              <img
                src={logo}
                alt="Cartify"
                style={{
                  width: '45px',
                  height: '45px',
                  marginRight: '10px',
                }}
              />
              Cartify
            </Navbar.Brand>
          </LinkContainer>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav">

            <SearchBox />

            <Nav className="ms-auto">

              {/* Theme Button */}
              <Button
                variant="outline-light"
                className="me-3"
                onClick={() => dispatch(toggleTheme())}
              >
                {darkMode ? <FaSun /> : <FaMoon />}
              </Button>

              {/* Wishlist */}
              <LinkContainer to="/wishlist">
                <Nav.Link>
                  <FaHeart />

                  {wishlistItems.length > 0 && (
                    <Badge bg="danger" pill className="ms-1">
                      {wishlistItems.length}
                    </Badge>
                  )}
                </Nav.Link>
              </LinkContainer>
              <NavDropdown
  title={
    <>
      <FaBell />

      {unreadCount > 0 && (
        <Badge
          pill
          bg="danger"
          style={{ marginLeft: '5px' }}
        >
          {unreadCount}
        </Badge>
      )}
    </>
  }
  id="notification-dropdown"
  align="end"
>
  {notifications.length === 0 ? (
    <NavDropdown.Item disabled>
      No notifications
    </NavDropdown.Item>
  ) : (
    <>
      {notifications.slice(0, 5).map((notification) => (
        <NavDropdown.Item
          key={notification._id}
          className={!notification.read ? 'fw-bold' : ''}
        >
          🔔 {notification.message}
          <br />
          <small className="text-muted">
            {new Date(notification.createdAt).toLocaleString()}
          </small>
        </NavDropdown.Item>
      ))}

      <NavDropdown.Divider />

      <LinkContainer to="/notifications">
        <NavDropdown.Item>
          View All Notifications
        </NavDropdown.Item>
      </LinkContainer>
    </>
  )}
</NavDropdown>
              {/* Cart */}
              <LinkContainer to="/cart">
                <Nav.Link>
                  <FaShoppingCart /> Cart

                  {cartItems.length > 0 && (
                    <Badge pill bg="success" className="ms-1">
                      {cartItems.reduce((a, c) => a + c.qty, 0)}
                    </Badge>
                  )}
                </Nav.Link>
              </LinkContainer>

              {/* User */}
              {userInfo ? (
                <NavDropdown title={userInfo.name} id="username">

                  <LinkContainer to="/profile">
                    <NavDropdown.Item>Profile</NavDropdown.Item>
                  </LinkContainer>

                  <NavDropdown.Item onClick={logoutHandler}>
                    Logout
                  </NavDropdown.Item>

                </NavDropdown>
              ) : (
                <LinkContainer to="/login">
                  <Nav.Link>
                    <FaUser /> Sign In
                  </Nav.Link>
                </LinkContainer>
              )}

              {/* Admin */}
              {userInfo && userInfo.isAdmin && (
                <NavDropdown title="Admin" id="adminmenu">

                  <LinkContainer to="/admin/dashboard">
                    <NavDropdown.Item>
                      Dashboard
                    </NavDropdown.Item>
                  </LinkContainer>

                  <LinkContainer to="/admin/productlist">
                    <NavDropdown.Item>
                      Products
                    </NavDropdown.Item>
                  </LinkContainer>

                  <LinkContainer to="/admin/orderlist">
                    <NavDropdown.Item>
                      Orders
                    </NavDropdown.Item>
                  </LinkContainer>

                  <LinkContainer to="/admin/userlist">
                    <NavDropdown.Item>
                      Users
                    </NavDropdown.Item>
                  </LinkContainer>
                  <LinkContainer to="/admin/couponlist">
                    <NavDropdown.Item>Coupons</NavDropdown.Item>
                  </LinkContainer>
                </NavDropdown>
              )}

            </Nav>

          </Navbar.Collapse>

        </Container>
      </Navbar>
    </header>
  );
};

export default Header;