import { __ } from "@wordpress/i18n";
import {
  RichText,
  MediaUpload,
  InspectorControls,
  useBlockProps,
} from "@wordpress/block-editor";
import {
  PanelBody,
  Button,
  SelectControl,
  TextControl,
} from "@wordpress/components";
import { Fragment } from "@wordpress/element";

export default function Edit({ attributes, setAttributes }) {
  const { title, content, buttonText, buttonUrl, imageUrl, size } = attributes;

  // 👇 Esto agrega automáticamente:
  // wp-block-plugin-cta-cta
  const blockProps = useBlockProps({
    className: `cta-${size}`,
  });

  return (
    <Fragment>
      <InspectorControls>
        <PanelBody title={__("CTA Settings", "plugin-cta")}>
          <SelectControl
            label={__("Size", "plugin-cta")}
            value={size}
            options={[
              { label: "Small", value: "small" },
              { label: "Medium", value: "medium" },
              { label: "Large", value: "large" },
            ]}
            onChange={(value) => setAttributes({ size: value })}
          />
        </PanelBody>
      </InspectorControls>

      <div {...blockProps}>
        <div className="cta-body">
          {/* IMAGE LEFT */}
          <div className="cta-image">
            {imageUrl ? (
              <img src={imageUrl} alt="" />
            ) : (
              <MediaUpload
                onSelect={(media) => setAttributes({ imageUrl: media.url })}
                allowedTypes={["image"]}
                render={({ open }) => (
                  <Button onClick={open} variant="secondary">
                    {__("Select Image", "plugin-cta")}
                  </Button>
                )}
              />
            )}
          </div>

          {/* RIGHT COLUMN */}
          <div className="cta-content-wrapper">
            {/* TITLE */}
            <div className="cta-header">
              <RichText
                tagName="h2"
                placeholder={__("Add title…", "plugin-cta")}
                value={title}
                onChange={(value) => setAttributes({ title: value })}
              />
            </div>

            {/* DESCRIPTION */}
            <div className="cta-content">
              <RichText
                tagName="p"
                placeholder={__("Add description…", "plugin-cta")}
                value={content}
                onChange={(value) => setAttributes({ content: value })}
              />
            </div>

            {/* BUTTON CONTROLS */}
            <TextControl
              label={__("Button Text", "plugin-cta")}
              value={buttonText}
              onChange={(value) => setAttributes({ buttonText: value })}
            />

            <TextControl
              label={__("Button URL", "plugin-cta")}
              value={buttonUrl}
              onChange={(value) => setAttributes({ buttonUrl: value })}
            />

            {buttonText && (
              <a
                href="#"
                className="cta-button"
                onClick={(e) => e.preventDefault()}
              >
                {buttonText}
              </a>
            )}
          </div>
        </div>
      </div>
    </Fragment>
  );
}
