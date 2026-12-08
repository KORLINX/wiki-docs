# Contributing to the KORLINX Wiki

## Publishing preliminary product data

Publish a product value as final only when it is supported by a released, product-specific source and approved by the responsible product or hardware owner. Suitable sources include a released datasheet, controlled drawing, qualification report, or approved manufacturing specification.

If a value is useful for engineering evaluation but its release evidence is not available:

- label the value as **Preliminary** in headings and table columns;
- identify the evidence or approval required before production use;
- do not infer a module limit from an SoC or component limit;
- do not describe repository history with terms such as “draft source” or “supplied draft”; and
- place the following admonition before the preliminary values, without changing its wording:

```md
:::caution Preliminary product data
The values in this section are provided for engineering evaluation only and are not approved production limits. Before production, verify them against the released product datasheet and approved qualification and manufacturing records.
:::
```

When the supporting source and approval become available, replace the preliminary values with the released values, remove the admonition, and link or identify the governing document where practical.
