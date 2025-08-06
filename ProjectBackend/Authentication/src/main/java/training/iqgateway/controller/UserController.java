package training.iqgateway.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import training.iqgateway.entity.Employee;
import training.iqgateway.entity.User;
import training.iqgateway.service.UserService;

@RestController
@RequestMapping("/user")
public class UserController {
	
	@Autowired
	UserService userService;
	
	public ResponseEntity<?> getUserDetails(String userEmail, String password) {
		User user =	userService.getUserDetails(userEmail, password);
		
		if(user.getRole().equalsIgnoreCase("employee")) {
			// Fetch employee details if the user is an employee
			Employee employee = userService.getEmployeeDetails(userEmail);
			if (employee == null) {
				return ResponseEntity.status(404).body("Employee not found");
			}
			return ResponseEntity.ok(employee);
		} else if (user.getRole().equalsIgnoreCase("admin") || user.getRole().equalsIgnoreCase("Insurance agent") || user.getRole().equalsIgnoreCase("Hospital admin")) {
			// Handle admin-specific logic here
			return ResponseEntity.ok(user);
		} 
		
		return ResponseEntity.notFound().build();
	}
	
	public void logoutUser(HttpSession session) {
		userService.logoutUser(session);
		// Additional logout logic can be added here if needed
	}
}
