package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.MedicineSupplier;
import com.example.demo.Service.MedicineSupplierService;

@RestController
@RequestMapping("/api/medicine-suppliers")
@CrossOrigin(origins = "*")
public class MedicineSupplierController {

    private final MedicineSupplierService medicineSupplierService;

    public MedicineSupplierController(MedicineSupplierService medicineSupplierService) {
        this.medicineSupplierService = medicineSupplierService;
    }

    @PostMapping
    public ResponseEntity<MedicineSupplier> createSupplier(@RequestBody MedicineSupplier supplier) {
        MedicineSupplier savedSupplier = medicineSupplierService.addSupplier(supplier);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedSupplier);
    }

    @GetMapping
    public List<MedicineSupplier> getAllSuppliers() {
        return medicineSupplierService.getAllSuppliers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<MedicineSupplier> getSupplierById(@PathVariable Long id) {
        return medicineSupplierService.getSupplierById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<MedicineSupplier> updateSupplier(
            @PathVariable Long id,
            @RequestBody MedicineSupplier supplier) {
        return medicineSupplierService.updateSupplier(id, supplier)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSupplier(@PathVariable Long id) {
        if (!medicineSupplierService.deleteSupplier(id)) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
}