package com.example.demo;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.junit4.SpringRunner;
import org.springframework.test.web.servlet.MockMvc;


@RunWith(SpringRunner.class)
@SpringBootTest(classes = training.iqgateway.PoliciesApplication.class)
@AutoConfigureMockMvc
class PoliciesApplicationTests {

	@Autowired
    private MockMvc mockMvc;

    @Test
    void testGetPolicyById_Found() {

        try {
			mockMvc.perform(get("/policy/POL10045TN"))
					.andExpect(status().isOk())
							.andExpect(jsonPath("$.id").value("POL10045TN"))
							.andExpect(jsonPath("$.name").value("Silver Health Plan"));
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
    }

//    @Test
//    void testGetPackagesByEligibility_MatchFound() {
//        when(policyRepository.findById("POL1001")).thenReturn(Optional.of(testPolicy));
//
//        List<EmbeddedPolicyPackage> result = policyService.getPackagesByEligibility("POL1001", "employee");
//
//        assertEquals(1, result.size());
//        assertEquals("PKG001", result.get(0).getPackageId());
//    }
//
//    @Test
//    void testGetPackagesByEligibility_NoMatch() {
//        when(policyRepository.findById("POL1001")).thenReturn(Optional.of(testPolicy));
//
//        List<EmbeddedPolicyPackage> result = policyService.getPackagesByEligibility("POL1001", "invalid");
//
//        assertTrue(result.isEmpty());
//    }
//
//    @Test
//    void testGetPackagesByEligible_GlobalSearchMatch() {
//        when(policyRepository.findAll()).thenReturn(List.of(testPolicy));
//
//        List<EmbeddedPolicyPackage> result = policyService.getPackagesByEligible("manager");
//
//        assertEquals(1, result.size());
//        assertEquals("PKG002", result.get(0).getPackageId());
//    }
//
//    @Test
//    void testGetPackagesByEligible_NoMatch() {
//        when(policyRepository.findAll()).thenReturn(List.of(testPolicy));
//
//        List<EmbeddedPolicyPackage> result = policyService.getPackagesByEligible("unknown");
//
//        assertTrue(result.isEmpty());
//    }
}
