const API_URL = "http://localhost:8080/api/medicine-suppliers";

const supplierForm = document.querySelector("#supplier-form");
const supplierList = document.querySelector("#supplier-list");
const message = document.querySelector("#message");
const supplierCount = document.querySelector("#supplier-count");
const emptyState = document.querySelector("#empty-state");

function showMessage(text, isSuccess = false) {
    message.textContent = text;
    message.classList.toggle("success", isSuccess);
}

function getSupplierId() {
    const id = document.querySelector("#supplierId").value.trim();
    if (!id || !/^[1-9]\d*$/.test(id)) {
        throw new Error("Enter a valid supplier ID.");
    }
    return id;
}

function getSupplierData() {
    if (!supplierForm.reportValidity()) {
        return null;
    }

    const formData = new FormData(supplierForm);
    return {
        supplierName: formData.get("supplierName").trim(),
        companyName: formData.get("companyName").trim(),
        email: formData.get("email").trim(),
        phone: formData.get("phone").trim(),
        city: formData.get("city").trim(),
        suppliedCategory: formData.get("suppliedCategory").trim(),
        registrationDate: formData.get("registrationDate") || null
    };
}

async function request(url, options = {}) {
    const response = await fetch(url, options);
    if (!response.ok) {
        let detail = `Request failed (${response.status}).`;
        try {
            const body = await response.json();
            if (body.message) {
                detail = body.message;
            }
        } catch {
            // Use the HTTP status message when the response has no JSON body.
        }
        throw new Error(detail);
    }
    if (response.status === 204) {
        return null;
    }
    return response.json();
}

function addCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value === null || value === undefined || value === "" ? "—" : value;
    row.append(cell);
}

function addActionButton(container, label, className, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `button ${className}`;
    button.textContent = label;
    button.addEventListener("click", action);
    container.append(button);
}

function fillForm(supplier) {
    for (const [name, value] of Object.entries(supplier)) {
        const field = supplierForm.elements.namedItem(name);
        if (field) {
            field.value = value || "";
        }
    }
    showMessage(`Supplier ${supplier.supplierId} loaded.`, true);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderSuppliers(suppliers) {
    supplierList.replaceChildren();
    emptyState.hidden = suppliers.length > 0;
    supplierCount.textContent = `${suppliers.length} ${suppliers.length === 1 ? "supplier" : "suppliers"}`;

    for (const supplier of suppliers) {
        const row = document.createElement("tr");
        addCell(row, supplier.supplierId);
        addCell(row, supplier.supplierName);
        addCell(row, supplier.companyName);
        addCell(row, supplier.email);
        addCell(row, supplier.phone);
        addCell(row, supplier.city);
        addCell(row, supplier.suppliedCategory);
        addCell(row, supplier.registrationDate);

        const actions = document.createElement("td");
        actions.className = "actions";
        addActionButton(actions, "Edit", "button-edit", () => fillForm(supplier));
        addActionButton(actions, "Delete", "button-danger", () => deleteSupplier(supplier.supplierId));
        row.append(actions);
        supplierList.append(row);
    }
}

async function refreshSupplierTable() {
    const suppliers = await request(API_URL);
    renderSuppliers(suppliers);
}

async function refreshAfterChange(successMessage) {
    try {
        await refreshSupplierTable();
        showMessage(successMessage, true);
    } catch (error) {
        showMessage(`${successMessage} The list could not be refreshed: ${error.message}`);
    }
}

async function viewAllSuppliers() {
    try {
        await refreshSupplierTable();
        showMessage("Supplier list refreshed.", true);
    } catch (error) {
        showMessage(error.message);
    }
}

async function addSupplier() {
    try {
        const supplier = getSupplierData();
        if (!supplier) {
            return;
        }
        const savedSupplier = await request(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(supplier)
        });
        supplierForm.reset();
        await refreshAfterChange(`Supplier ${savedSupplier.supplierId} added.`);
    } catch (error) {
        showMessage(error.message);
    }
}

async function getSupplierById() {
    try {
        const id = getSupplierId();
        const supplier = await request(`${API_URL}/${id}`);
        fillForm(supplier);
    } catch (error) {
        showMessage(error.message);
    }
}

async function updateSupplier() {
    try {
        const id = getSupplierId();
        const supplier = getSupplierData();
        if (!supplier) {
            return;
        }
        await request(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(supplier)
        });
        await refreshAfterChange(`Supplier ${id} updated.`);
    } catch (error) {
        showMessage(error.message);
    }
}

async function deleteSupplier(id) {
    if (!window.confirm(`Delete supplier ${id}?`)) {
        return;
    }

    try {
        await request(`${API_URL}/${id}`, { method: "DELETE" });
        if (document.querySelector("#supplierId").value === String(id)) {
            supplierForm.reset();
        }
        await refreshAfterChange(`Supplier ${id} deleted.`);
    } catch (error) {
        showMessage(error.message);
    }
}

async function deleteSupplierById() {
    try {
        const id = getSupplierId();
        await deleteSupplier(id);
    } catch (error) {
        showMessage(error.message);
    }
}

document.querySelector("#add-button").addEventListener("click", addSupplier);
document.querySelector("#view-all-button").addEventListener("click", viewAllSuppliers);
document.querySelector("#get-by-id-button").addEventListener("click", getSupplierById);
document.querySelector("#update-button").addEventListener("click", updateSupplier);
document.querySelector("#delete-button").addEventListener("click", deleteSupplierById);
document.querySelector("#clear-button").addEventListener("click", () => {
    supplierForm.reset();
    showMessage("");
});

viewAllSuppliers();
