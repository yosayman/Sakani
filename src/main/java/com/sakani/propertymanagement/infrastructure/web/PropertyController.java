package com.sakani.propertymanagement.infrastructure.web;

import com.sakani.propertymanagement.application.dto.CreatePropertyCommand;
import com.sakani.propertymanagement.application.dto.PropertyResponse;
import com.sakani.propertymanagement.application.dto.UpdatePropertyCommand;
import com.sakani.propertymanagement.application.dto.UpdatePropertyStatusCommand;
import com.sakani.propertymanagement.application.port.in.PropertyUseCase;
import com.sakani.propertymanagement.domain.model.PropertyStatus;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/properties")
@RequiredArgsConstructor
public class PropertyController {

    private final PropertyUseCase propertyUseCase;

    @PostMapping
    public ResponseEntity<PropertyResponse> createProperty(@Valid @RequestBody CreatePropertyCommand command) {
        PropertyResponse created = propertyUseCase.createProperty(command);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PropertyResponse> updateProperty(
            @PathVariable Long id,
            @Valid @RequestBody UpdatePropertyCommand command) {
        PropertyResponse updated = propertyUseCase.updateProperty(id, command);
        return ResponseEntity.ok(updated);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<PropertyResponse> changePropertyStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdatePropertyStatusCommand command) {
        PropertyResponse updated = propertyUseCase.changePropertyStatus(id, command);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProperty(@PathVariable Long id) {
        propertyUseCase.deleteProperty(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PropertyResponse> getPropertyById(@PathVariable Long id) {
        return ResponseEntity.ok(propertyUseCase.getPropertyById(id));
    }

    @GetMapping
    public ResponseEntity<List<PropertyResponse>> getAllProperties(
            @RequestParam(required = false) PropertyStatus status) {
        if (status != null) {
            return ResponseEntity.ok(propertyUseCase.getPropertiesByStatus(status));
        }
        return ResponseEntity.ok(propertyUseCase.getAllProperties());
    }

    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<List<PropertyResponse>> getPropertiesByOwner(@PathVariable Long ownerId) {
        return ResponseEntity.ok(propertyUseCase.getPropertiesByOwner(ownerId));
    }
}