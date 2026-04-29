import { Formik, Form } from "formik";
import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import Section from "./components/Section";
import FormField from "./components/FormField";

function App() {
  const [activeSections, setActiveSections] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const sectionRefs = useRef([]);

  // ✅ Scroll logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSections((prev) =>
              prev.includes(id) ? prev : [...prev, id]
            );
          }
        });
      },
      { threshold: 0.5 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        phone: "",
        city: "",
        state: "",
        company: "",
        role: "",
      }}
      onSubmit={() => {
        setSubmitted(true);
      }}
    >
      {({ values }) => {
        // ✅ VALIDATION CHECK
        const allValid =
          values.name &&
          /\S+@\S+\.\S+/.test(values.email) &&
          /^[6-9]\d{9}$/.test(values.phone) &&
          values.city &&
          values.state &&
          values.company &&
          values.role;

        // 🔥 LOADER LOGIC (FINAL)
        useEffect(() => {
          if (allValid) {
            console.log("FORM VALID ✅");

            setLoading(true);

            const timer = setTimeout(() => {
              setLoading(false);
            }, 3000); // ⏳ 8 sec for visibility

            return () => clearTimeout(timer);
          }
        }, [allValid]);

        return (
          <Form style={{ display: "flex" }}>
            <Sidebar activeSections={activeSections} />

            <div style={{ marginLeft: "180px", width: "100%" }}>
              {/* 🔥 FULL SCREEN LOADER */}
              {loading && (
                <div
                  style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "rgba(0,0,0,0.7)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "#fff",
                    fontSize: "32px",
                    zIndex: 999,
                  }}
                >
                  🚀 Loading...
                </div>
              )}

              {/* Section A */}
              <Section
                id="A"
                title="Section A — Personal Info"
                innerRef={(el) => (sectionRefs.current[0] = el)}
              >
                <FormField
                  name="name"
                  placeholder="Name"
                  showError={submitted}
                />
                <FormField
                  name="email"
                  placeholder="Email"
                  validator="email"
                  showError={submitted}
                />
              </Section>

              {/* Section B */}
              <Section
                id="B"
                title="Section B — Contact Info"
                innerRef={(el) => (sectionRefs.current[1] = el)}
              >
                <FormField
                  name="phone"
                  placeholder="Phone"
                  validator="phone"
                  showError={submitted}
                />
                <FormField
                  name="city"
                  placeholder="City"
                  showError={submitted}
                />
              </Section>

              {/* Section C */}
              <Section
                id="C"
                title="Section C — Address"
                innerRef={(el) => (sectionRefs.current[2] = el)}
              >
                <FormField
                  name="state"
                  placeholder="State"
                  showError={submitted}
                />
                <FormField
                  name="company"
                  placeholder="Company"
                  showError={submitted}
                />
              </Section>

              {/* Section D */}
              <Section
                id="D"
                title="Section D — Work"
                innerRef={(el) => (sectionRefs.current[3] = el)}
              >
                <FormField
                  name="role"
                  placeholder="Role"
                  showError={submitted}
                />
                <FormField
                  name="company"
                  placeholder="Company Again"
                  showError={submitted}
                />
              </Section>

              <button
                type="submit"
                style={{
                  margin: "20px",
                  padding: "10px 20px",
                  background: "#4CAF50",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                }}
              >
                Submit
              </button>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}

export default App;
