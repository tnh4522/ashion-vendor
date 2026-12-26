// components/AddInventoryDetails.jsx
import React from 'react';
import { Table, InputNumber, Typography, Button, Upload, Image, Modal, message } from 'antd';
import { UploadOutlined, DeleteOutlined } from '@ant-design/icons';

const { Text } = Typography;
const { confirm } = Modal;

const AddInventoryDetails = ({
                                 variants,
                                 setVariants,
                                 variantImages,
                                 setVariantImages,
                                 isDisabled,
                             }) => {

    // Handle quantity updates for a specific variant
    const handleQuantityChange = (value, record) => {
        const updatedVariants = variants.map(variant => {
            if (variant.id === record.id) {
                return { ...variant, quantity: value };
            }
            return variant;
        });
        setVariants(updatedVariants);
    };

    // Handle replacing the image for a variant
    const handleReplaceVariantImage = (file, variant) => {
        if (!file) return;
        const updatedImages = { ...variantImages };
        updatedImages[variant.variant_name] = {
            id: variant.id, // Assuming variant has an 'id'
            file: file,
            url: URL.createObjectURL(file),
        };
        setVariantImages(updatedImages);
        message.success(`Image for variant ${variant.variant_name} replaced successfully`);
    };

    // Handle deleting the image for a variant
    const handleDeleteVariantImage = (variant) => {
        confirm({
            title: `Are you sure you want to delete the image for variant ${variant.variant_name}?`,
            content: 'This action cannot be undone.',
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk() {
                const updatedImages = { ...variantImages };
                delete updatedImages[variant.variant_name];
                setVariantImages(updatedImages);
                message.success(`Image for variant ${variant.variant_name} deleted successfully`);
            },
        });
    };

    // Handle adding an image for a variant (if not set yet)
    const handleAddVariantImage = (file, variant) => {
        if (variantImages[variant.variant_name]) {
            message.error(`Variant ${variant.variant_name} already has an image. Please replace the existing image.`);
            return;
        }
        const updatedImages = { ...variantImages };
        updatedImages[variant.variant_name] = {
            id: variant.id,
            file: file,
            url: URL.createObjectURL(file),
        };
        setVariantImages(updatedImages);
        message.success(`Image for variant ${variant.variant_name} added successfully`);
    };

    const columns = [
        {
            title: 'Variant Name',
            dataIndex: 'variant_name',
            key: 'variant_name',
            render: text => <Text>{text}</Text>,
        },
        {
            title: 'Quantity',
            dataIndex: 'quantity',
            key: 'quantity',
            render: (text, record) => (
                <InputNumber
                    min={0}
                    value={record.quantity}
                    onChange={(value) => handleQuantityChange(value, record)}
                    disabled={isDisabled}
                />
            ),
        },
        {
            title: 'Variant Image',
            dataIndex: 'variant_image',
            key: 'variant_image',
            render: (text, record) => {
                const image = variantImages[record.variant_name];
                return (
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        {image ? (
                            <Image
                                src={image.url}
                                alt={record.variant_name}
                                style={{ width: '50px', height: '50px', objectFit: 'cover', marginRight: '10px' }}
                                preview={false}
                            />
                        ) : (
                            <div style={{ width: '50px', height: '50px', background: '#f0f0f0', display: 'flex', justifyContent: 'center', alignItems: 'center', marginRight: '10px' }}>
                                <Text type="secondary">None</Text>
                            </div>
                        )}
                        <Upload
                            beforeUpload={(file) => {
                                handleReplaceVariantImage(file, record);
                                return false; // Prevent automatic upload
                            }}
                            showUploadList={false}
                            disabled={isDisabled}
                        >
                            <Button icon={<UploadOutlined />} size="small">Replace</Button>
                        </Upload>
                        {image ? (
                            <Button
                                icon={<DeleteOutlined />}
                                size="small"
                                danger
                                onClick={() => handleDeleteVariantImage(record)}
                                disabled={isDisabled}
                                style={{ marginLeft: '5px' }}
                            />
                        ) : (
                            <Upload
                                beforeUpload={(file) => {
                                    handleAddVariantImage(file, record);
                                    return false;
                                }}
                                showUploadList={false}
                                disabled={isDisabled}
                            >
                                <Button icon={<UploadOutlined />} size="small">Add</Button>
                            </Upload>
                        )}
                    </div>
                );
            },
        },
    ];

    return (
        <div>
            <Table
                dataSource={variants}
                columns={columns}
                rowKey="id"
                pagination={false}
                bordered
                scroll={{ x: 'max-content' }}
            />
        </div>
    );
};

export default AddInventoryDetails;
